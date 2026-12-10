// Direct reqwest HTTP transport, not Infoblox SDK adoption.
use std::{env, io::{Read, Write}, time::Duration};

const CAP: u64 = 1024 * 1024;

fn perform() -> Result<(), ()> {
    let get = |key| env::var(key).unwrap_or_default();
    if get("WAPI_HOST") != "10.113.21.86" || !["", "2.14"].contains(&get("WAPI_VERSION").as_str()) {
        return Err(());
    }
    let user = get("WAPI_USERNAME");
    let password = get("WAPI_PASSWORD");
    let mut view = get("WAPI_LAB_VIEW");
    if view.is_empty() { view = "default".into(); }
    if user.is_empty() || password.is_empty() || user.contains(':')
        || format!("{user}{password}").chars().any(|c| matches!(c, '\r'|'\n'|'\0'))
        || view.len() > 256 || view.chars().any(|c| c < ' ' || c == '\x7f') { return Err(()); }
    let tls = get("WAPI_ALLOW_INSECURE_TLS");
    if !["", "0", "1"].contains(&tls.as_str()) { return Err(()); }
    let client = reqwest::blocking::Client::builder()
        .no_proxy().redirect(reqwest::redirect::Policy::none()).retry(reqwest::retry::never())
        .timeout(Duration::from_secs(15)).connect_timeout(Duration::from_secs(15))
        .danger_accept_invalid_certs(tls == "1")
        .build().map_err(|_| ())?;
    let request = match get("WAPI_READ_INDEX").as_str() {
        "0" => client.get("https://10.113.21.86/wapi/v2.14/")
            .query(&[("_schema", "1"), ("_schema_version", "2")]),
        "1" => client.get("https://10.113.21.86/wapi/v2.14/view")
            .query(&[("name", view.as_str()), ("_max_results", "2"), ("_return_fields", "name")]),
        "2" => client.get("https://10.113.21.86/wapi/v2.14/view")
            .query(&[("name", view.as_str()), ("_max_results", "2"), ("_return_fields", "name,is_default")]),
        "3" | "4" => client.get("https://10.113.21.86/wapi/v2.14/view")
            .query(&[("name", view.as_str()), ("_max_results", "2"), ("_return_fields", "name,is_default"),
                ("is_default", if get("WAPI_READ_INDEX") == "3" { "true" } else { "false" })]),
        "5" => client.get("https://10.113.21.86/wapi/v2.14/view")
            .query(&[("name", view.as_str()), ("_max_results", "2"), ("_return_fields", "name,max_cache_ttl,use_max_cache_ttl")]),
        "6" => client.get("https://10.113.21.86/wapi/v2.14/networkview")
            .query(&[("is_default", "true"), ("_max_results", "2"), ("_return_fields", "is_default")]),
        "7" => client.get("https://10.113.21.86/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default,associated_dns_views"),
        _ => return Err(()),
    };
    let response = request.basic_auth(user, Some(password)).send().map_err(|_| ())?;
    let status = response.status().as_u16();
    let mut bytes = Vec::new();
    if status == 200 {
        response.take(CAP + 1).read_to_end(&mut bytes).map_err(|_| ())?;
        if bytes.len() as u64 > CAP { return Err(()); }
        let index = get("WAPI_READ_INDEX");
        if matches!(index.as_str(), "2" | "3" | "4" | "5" | "6" | "7") {
            let value = serde_json::from_slice::<serde_json::Value>(&bytes).map_err(|_| ())?;
            let items = value.as_array().ok_or(())?;
            if items.len() > 1 || (matches!(index.as_str(), "2" | "5" | "6" | "7") && items.len() != 1) { return Err(()); }
            for row in items {
                let item = row.as_object().ok_or(())?;
                if index == "7" {
                    let labels = item.get("associated_dns_views").and_then(|value| value.as_array()).ok_or(())?;
                    if item.get("is_default").and_then(|value| value.as_bool()) != Some(true)
                        || labels.iter().any(|value| value.as_str().is_none())
                        || item.keys().any(|key| !matches!(key.as_str(), "is_default" | "associated_dns_views" | "_ref"))
                    { return Err(()); }
                    continue;
                }
                if index == "6" {
                    if item.get("is_default").and_then(|value| value.as_bool()) != Some(true)
                        || item.keys().any(|key| !matches!(key.as_str(), "is_default" | "_ref"))
                    { return Err(()); }
                    continue;
                }
                if index == "5" {
                    let ttl = item.get("max_cache_ttl").and_then(|value| value.as_f64()).ok_or(())?;
                    if item.get("name").and_then(|value| value.as_str()) != Some(view.as_str())
                        || item.get("use_max_cache_ttl").and_then(|value| value.as_bool()).is_none()
                        || !(ttl >= 0.0 && ttl <= 4294967295.0) || ttl != (ttl as u32) as f64
                        || item.keys().any(|key| !matches!(key.as_str(), "name" | "max_cache_ttl" | "use_max_cache_ttl" | "_ref"))
                    { return Err(()); }
                    continue;
                }
                if item.get("name").and_then(|value| value.as_str()) != Some(view.as_str())
                    || item.get("is_default").and_then(|value| value.as_bool()).is_none()
                    || (index != "2" && item.get("is_default").and_then(|value| value.as_bool()) != Some(index == "3"))
                    || item.keys().any(|key| !matches!(key.as_str(), "name" | "is_default" | "_ref"))
                { return Err(()); }
            }
        }
    }
    let mut output = std::io::stdout().lock();
    output.write_all(&bytes).map_err(|_| ())?;
    write!(output, "\n{status}").map_err(|_| ())?;
    Ok(())
}

fn main() {
    if perform().is_err() { std::process::exit(1); }
}
