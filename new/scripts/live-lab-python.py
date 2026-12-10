"""One request, fixed destination, no redirects, retries, or ambient proxies."""
import base64
import http.client
import json
import os
import re
import signal
import ssl
import sys
import urllib.parse


def require(ok):
    if not ok:
        raise ValueError("invalid")


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result)
        result[key] = value
    return result


def validate(c):
    require(type(c) is dict and set(c) in (
        {"protocol", "mode", "runId", "view", "route", "method"},
        {"protocol", "mode", "runId", "view", "route", "method", "data"}))
    require(type(c["protocol"]) is int and c["protocol"] == 1)
    require(c["mode"] in ("run", "recover"))
    require(type(c["runId"]) is str and re.fullmatch("[a-z0-9]{8,32}", c["runId"]))
    require(type(c["view"]) is str and 0 < len(c["view"]) <= 256
            and not re.search(r"[\x00-\x1f\x7f]", c["view"]))
    route, method = c["route"], c["method"]
    require(type(route) is str and len(route) <= 4096 and method in ("GET", "POST", "DELETE"))
    m = re.fullmatch(r"/wapi/v2\.14/([A-Za-z0-9_:./-]*)\?([^#]*)", route)
    require(m and ".." not in m[1])
    p = m[1]
    require(not re.search(r"%(?![0-9a-fA-F]{2})", m[2]))
    q = unique(urllib.parse.parse_qsl(m[2], keep_blank_values=True, encoding="utf-8", errors="strict"))
    require(not any(re.search(r"[\x00-\x1f\x7f]", k + v) for k, v in q.items()))
    absent = "data" not in c
    if method == "GET" and absent:
        if p == "" and q == {"_schema": "1", "_schema_version": "2"}:
            return
        if p == "view" and q == {"_max_results": "16", "_return_fields": "name"}:
            return
    fields = {"zone_auth": "fqdn,view,comment,disable",
              "record:caa": "name,view,comment,disable,ca_flag,ca_tag,ca_value"}
    kind = p.split("/")[0]
    require(kind in fields)
    ref = "/" in p
    require(not ref or re.fullmatch(re.escape(kind) + r"/[A-Za-z0-9_:./-]+", p))
    zone = "wapi-qa-" + c["runId"] + ".invalid"
    identity = {"fqdn" if kind == "zone_auth" else "name":
                zone if kind == "zone_auth" else "owner-policy." + zone, "view": c["view"]}
    owner = "wapi-lab-owner:" + c["runId"]
    if method == "DELETE" and ref and not q and absent:
        return
    if method == "GET" and absent:
        if ref and q == {"_return_fields": fields[kind]}:
            return
        expected = dict(identity, _max_results="16", _return_fields=fields[kind])
        if not ref and (q == expected or q == dict(expected, comment=owner)):
            return
    expected = dict(identity, comment=owner, disable=True)
    if kind == "record:caa":
        expected.update(ca_flag=0, ca_tag="issue", ca_value=";")
    if method == "POST" and c["mode"] == "run" and not ref and not q:
        data = c.get("data")
        require(type(data) is dict and data == expected and type(data.get("disable")) is bool)
        require(kind != "record:caa" or type(data.get("ca_flag")) is int)
        return
    require(False)


def deadline(*_):
    raise TimeoutError("deadline")


def main():
    raw = sys.stdin.buffer.read(16385)
    require(len(raw) <= 16384)
    c = json.loads(raw.decode("utf-8"), object_pairs_hook=unique)
    validate(c)
    user, password = os.environ.get("WAPI_USERNAME", ""), os.environ.get("WAPI_PASSWORD", "")
    require(all(0 < len(x) < 4096 and not re.search(r"[\x00-\x1f\x7f]", x) for x in (user, password)))
    require(":" not in user)
    require(os.environ.get("WAPI_ALLOW_INSECURE_TLS", "") in ("", "0", "1"))
    context = ssl.create_default_context()
    if os.environ.get("WAPI_ALLOW_INSECURE_TLS") == "1":
        context.check_hostname = False
        context.verify_mode = ssl.CERT_NONE
    connection = http.client.HTTPSConnection("10.113.21.86", timeout=15, context=context)
    signal.signal(signal.SIGALRM, deadline)
    signal.setitimer(signal.ITIMER_REAL, 15)
    try:
        auth = base64.b64encode((user + ":" + password).encode()).decode("ascii")
        body = json.dumps(c["data"]).encode() if "data" in c else None
        connection.request(c["method"], c["route"], body=body,
                           headers={"Authorization": "Basic " + auth, "Content-Type": "application/json"})
        response = connection.getresponse()
        payload = response.read(1048577)
        require(len(payload) <= 1048576)
        require(response.length in (None, 0))
        text = payload.decode("utf-8", errors="strict")
        output = json.dumps({"statusCode": response.status, "body": text}, ensure_ascii=True)
    finally:
        connection.close()
        signal.setitimer(signal.ITIMER_REAL, 0)
    sys.stdout.write(output)


if __name__ == "__main__":
    try:
        main()
    except BaseException:
        sys.exit(1)
