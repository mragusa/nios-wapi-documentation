use serde::{Deserialize, Deserializer, Serialize};
use std::{
    collections::BTreeMap,
    env,
    io::{self, Read, Write},
    time::Duration,
};

type Result<T> = std::result::Result<T, Box<dyn std::error::Error>>;
fn require(ok: bool) -> Result<()> {
    if ok {
        Ok(())
    } else {
        Err("invalid".into())
    }
}
fn present_payload<'de, D: Deserializer<'de>>(
    d: D,
) -> std::result::Result<Option<Payload>, D::Error> {
    Payload::deserialize(d).map(Some)
}
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Envelope {
    protocol: u8,
    mode: String,
    #[serde(rename = "runId")]
    run_id: String,
    view: String,
    route: String,
    method: String,
    #[serde(default, deserialize_with = "present_payload")]
    data: Option<Payload>,
}
#[derive(Deserialize, Serialize)]
#[serde(untagged)]
enum Payload {
    Zone(Zone),
    Caa(Caa),
}
#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
struct Zone {
    fqdn: String,
    view: String,
    comment: String,
    disable: bool,
}
#[derive(Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
struct Caa {
    name: String,
    view: String,
    comment: String,
    disable: bool,
    ca_flag: u8,
    ca_tag: String,
    ca_value: String,
}
fn clean(s: &str) -> bool {
    !s.chars().any(|c| c <= '\u{1f}' || c == '\u{7f}')
}
fn decode(s: &str) -> Result<String> {
    let mut out = Vec::new();
    let mut b = s.as_bytes().iter().copied();
    while let Some(c) = b.next() {
        out.push(match c {
            b'+' => b' ',
            b'%' => {
                let h = b
                    .next()
                    .and_then(|x| (x as char).to_digit(16))
                    .ok_or("percent")?;
                let l = b
                    .next()
                    .and_then(|x| (x as char).to_digit(16))
                    .ok_or("percent")?;
                (h * 16 + l) as u8
            }
            _ => c,
        });
    }
    let text = String::from_utf8(out)?;
    require(clean(&text))?;
    Ok(text)
}
fn query(s: &str) -> Result<BTreeMap<String, String>> {
    let mut q = BTreeMap::new();
    for part in s.split('&').filter(|x| !x.is_empty()) {
        let (k, v) = part.split_once('=').unwrap_or((part, ""));
        require(q.insert(decode(k)?, decode(v)?).is_none())?;
    }
    Ok(q)
}
fn map(pairs: &[(&str, &str)]) -> BTreeMap<String, String> {
    pairs
        .iter()
        .map(|(k, v)| (k.to_string(), v.to_string()))
        .collect()
}
fn parse_envelope(raw: &[u8]) -> Result<Envelope> {
    require(raw.len() <= 16384)?;
    let c: Envelope = serde_json::from_slice(raw)?;
    validate(&c)?;
    Ok(c)
}
fn validate(c: &Envelope) -> Result<()> {
    require(c.protocol == 1 && matches!(c.mode.as_str(), "run" | "recover"))?;
    require(
        (8..=32).contains(&c.run_id.len())
            && c.run_id
                .bytes()
                .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit()),
    )?;
    require((1..=256).contains(&c.view.chars().count()) && clean(&c.view))?;
    require(c.route.len() <= 4096 && matches!(c.method.as_str(), "GET" | "POST" | "DELETE"))?;
    let rest = c.route.strip_prefix("/wapi/v2.14/").ok_or("route")?;
    let (p, qs) = rest.split_once('?').ok_or("query")?;
    require(
        !p.contains("..")
            && p.bytes()
                .all(|b| b.is_ascii_alphanumeric() || b"_:./-".contains(&b))
            && !qs.contains('#'),
    )?;
    let q = query(qs)?;
    let absent = c.data.is_none();
    if c.method == "GET" && absent {
        if p.is_empty() && q == map(&[("_schema", "1"), ("_schema_version", "2")]) {
            return Ok(());
        }
        if p == "view" && q == map(&[("_max_results", "16"), ("_return_fields", "name")]) {
            return Ok(());
        }
    }
    let kind = p.split('/').next().ok_or("kind")?;
    let fields = match kind {
        "zone_auth" => "fqdn,view,comment,disable",
        "record:caa" => "name,view,comment,disable,ca_flag,ca_tag,ca_value",
        _ => return Err("kind".into()),
    };
    let reference = p.contains('/');
    require(!reference || p.len() > kind.len() + 1)?;
    let zone = format!("wapi-qa-{}.invalid", c.run_id);
    let name = if kind == "zone_auth" {
        zone.clone()
    } else {
        format!("owner-policy.{zone}")
    };
    let owner = format!("wapi-lab-owner:{}", c.run_id);
    if c.method == "DELETE" && reference && q.is_empty() && absent {
        return Ok(());
    }
    if c.method == "GET" && absent {
        if reference && q == map(&[("_return_fields", fields)]) {
            return Ok(());
        }
        let mut expected = map(&[
            (if kind == "zone_auth" { "fqdn" } else { "name" }, &name),
            ("view", &c.view),
            ("_max_results", "16"),
            ("_return_fields", fields),
        ]);
        if !reference && q == expected {
            return Ok(());
        }
        expected.insert("comment".into(), owner.clone());
        if !reference && q == expected {
            return Ok(());
        }
    }
    require(c.method == "POST" && c.mode == "run" && !reference && q.is_empty())?;
    match &c.data {
        Some(Payload::Zone(z)) => require(
            kind == "zone_auth"
                && z.fqdn == name
                && z.view == c.view
                && z.comment == owner
                && z.disable,
        ),
        Some(Payload::Caa(z)) => require(
            kind == "record:caa"
                && z.name == name
                && z.view == c.view
                && z.comment == owner
                && z.disable
                && z.ca_flag == 0
                && z.ca_tag == "issue"
                && z.ca_value == ";",
        ),
        None => Err("data".into()),
    }
}
#[derive(Serialize)]
struct Response {
    #[serde(rename = "statusCode")]
    status_code: u16,
    body: String,
}
fn main_inner() -> Result<()> {
    require(env::args_os().len() == 1)?;
    let mut raw = Vec::new();
    io::stdin().take(16385).read_to_end(&mut raw)?;
    let c = parse_envelope(&raw)?;
    let user = env::var("WAPI_USERNAME")?;
    let password = env::var("WAPI_PASSWORD")?;
    require(
        [&user, &password]
            .iter()
            .all(|s| !s.is_empty() && s.chars().count() < 4096 && clean(s))
            && !user.contains(':'),
    )?;
    let tls = env::var("WAPI_ALLOW_INSECURE_TLS").or_else(|e| match e {
        env::VarError::NotPresent => Ok(String::new()),
        _ => Err(e),
    })?;
    require(matches!(tls.as_str(), "" | "0" | "1"))?;
    // Bound the entire one-shot HTTP operation, including a trickling body.
    let deadline = std::time::Instant::now() + Duration::from_secs(15);
    let _watchdog = std::thread::Builder::new().spawn(move || {
        std::thread::sleep(deadline.saturating_duration_since(std::time::Instant::now()));
        std::process::exit(1);
    })?;
    let client = reqwest::blocking::Client::builder()
        .no_proxy()
        .redirect(reqwest::redirect::Policy::none())
        .retry(reqwest::retry::never())
        .timeout(Duration::from_secs(15))
        .http1_only()
        .pool_max_idle_per_host(0)
        .danger_accept_invalid_certs(tls == "1")
        .build()?;
    let mut request = client
        .request(
            c.method.parse()?,
            format!("https://10.113.21.86{}", c.route),
        )
        .basic_auth(user, Some(password))
        .header("Content-Type", "application/json");
    if let Some(data) = c.data {
        request = request.body(serde_json::to_vec(&data)?);
    }
    let response = request.send()?;
    let status_code = response.status().as_u16();
    let mut bytes = Vec::new();
    response.take(1048577).read_to_end(&mut bytes)?;
    require(bytes.len() <= 1048576)?;
    let output = Response {
        status_code,
        body: String::from_utf8(bytes)?,
    };
    io::stdout().write_all(&serde_json::to_vec(&output)?)?;
    Ok(())
}
fn main() {
    std::panic::set_hook(Box::new(|_| {}));
    if main_inner().is_err() {
        std::process::exit(1);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    fn base(extra: &str) -> String {
        format!(
            r#"{{"protocol":1,"mode":"run","runId":"abcd1234","view":"default","route":"/wapi/v2.14/?_schema=1&_schema_version=2","method":"GET"{extra}}}"#
        )
    }
    #[test]
    fn envelope_strict() {
        assert!(parse_envelope(base("").as_bytes()).is_ok());
        for extra in [
            r#","protocol":1"#,
            r#","mode":"run"#,
            r#","Protocol":1"#,
            r#","protocol|mode":1"#,
            r#","data":null"#,
        ] {
            assert!(parse_envelope(base(extra).as_bytes()).is_err());
        }
        for (a, b) in [
            (r#""protocol":1"#, r#""protocol":1.0"#),
            (r#""protocol":1"#, r#""protocol":null"#),
            (r#""protocol":1"#, r#""protocol":false"#),
            ("GET", "PUT"),
            ("_schema=1", "_schema=1&_schema=1"),
            ("_schema=1", "_schema=%ff"),
            ("_schema=1", "_schema=%xz"),
        ] {
            assert!(parse_envelope(base("").replace(a, b).as_bytes()).is_err());
        }
        assert!(parse_envelope(format!("{} false", base("")).as_bytes()).is_err());
        assert!(parse_envelope(&base("").as_bytes()[..10]).is_err());
        assert!(parse_envelope(&[255]).is_err());
    }
    fn post(caa: bool) -> String {
        let (kind, data) = if caa {
            (
                "record:caa",
                r#""name":"owner-policy.wapi-qa-abcd1234.invalid","ca_flag":0,"ca_tag":"issue","ca_value":";""#,
            )
        } else {
            ("zone_auth", r#""fqdn":"wapi-qa-abcd1234.invalid""#)
        };
        format!(
            r#"{{"protocol":1,"mode":"run","runId":"abcd1234","view":"default","route":"/wapi/v2.14/{kind}?","method":"POST","data":{{{data},"view":"default","comment":"wapi-lab-owner:abcd1234","disable":true}}}}"#
        )
    }
    #[test]
    fn untagged_payload_strict() {
        for caa in [false, true] {
            let s = post(caa);
            assert!(parse_envelope(s.as_bytes()).is_ok());
            for replacement in [
                r#""disable":true,"disable":true"#,
                r#""disable":true,"Unknown":1"#,
                r#""Disable":true"#,
                r#""disable":1"#,
                r#""disable":null"#,
            ] {
                assert!(
                    parse_envelope(s.replace(r#""disable":true"#, replacement).as_bytes()).is_err()
                );
            }
            assert!(parse_envelope(
                s.replace(r#""mode":"run""#, r#""mode":"recover""#)
                    .as_bytes()
            )
            .is_err());
        }
        for replacement in ["0.0", "null", "false", "256"] {
            assert!(parse_envelope(
                post(true)
                    .replace(r#""ca_flag":0"#, &format!(r#""ca_flag":{replacement}"#))
                    .as_bytes()
            )
            .is_err());
        }
    }
    #[test]
    fn authority() {
        let s = post(false);
        for (a, b) in [
            ("zone_auth?", "record:caa?"),
            ("zone_auth?", "zone_auth/x?"),
            ("abcd1234.invalid", "foreign.invalid"),
            ("zone_auth?", "zone_auth?x=1"),
            ("zone_auth?", "zone_auth/../?"),
            ("zone_auth?", "zone_auth%2f?"),
            ("zone_auth?", "zone_auth?#fragment"),
        ] {
            assert!(parse_envelope(s.replace(a, b).as_bytes()).is_err());
        }
        assert!(query("x=1&%78=2").is_err());
    }
}
