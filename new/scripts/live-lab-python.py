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
    require(type(c) is dict)
    require(set(c) - {"canaryCase"} in (
        {"protocol", "mode", "runId", "view", "route", "method"},
        {"protocol", "mode", "runId", "view", "route", "method", "data"}))
    require(type(c["protocol"]) is int and c["protocol"] == 1)
    require("canaryCase" not in c or c["canaryCase"] in ("caa", "srv"))
    srv = c.get("canaryCase") == "srv"
    require(c["mode"] in ("run", "recover"))
    require(type(c["runId"]) is str and re.fullmatch("[a-z0-9]{8,32}", c["runId"]))
    require(type(c["view"]) is str and 0 < len(c["view"]) <= 256
            and not re.search(r"[\x00-\x1f\x7f]", c["view"]))
    route, method = c["route"], c["method"]
    require(type(route) is str and len(route) <= 4096 and method in ("GET", "POST", "DELETE", "PUT"))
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
    if srv:
        fields = {"zone_auth": fields["zone_auth"], "record:a": "name,view,comment,ipv4addr",
                  "record:srv": "name,view,comment,target,port,priority,weight"}
    kind = p.split("/")[0]
    require(kind in fields)
    ref = "/" in p
    require(not ref or re.fullmatch(re.escape(kind) + r"/[A-Za-z0-9_:./-]+", p))
    zone = "wapi-qa-" + c["runId"] + ".invalid"
    names = {"zone_auth": zone, "record:caa": "owner-policy." + zone,
             "record:a": "alpha." + zone, "record:srv": "_wapi._tcp.service." + zone}
    identity = {"fqdn" if kind == "zone_auth" else "name": names[kind], "view": c["view"]}
    owner = "wapi-lab-owner:" + c["runId"]
    if method == "DELETE" and ref and not q and absent:
        return
    if method == "GET" and absent:
        if ref and (q == {"_return_fields": fields[kind]} or
                    (srv and kind == "record:a" and q == {"_return_fields": fields[kind] + ",ttl,use_ttl"})):
            return
        expected = dict(identity, _max_results="16", _return_fields=fields[kind])
        if not ref and (q == expected or q == dict(expected, comment=owner)):
            return
    if method == "PUT" and srv and c["mode"] == "run" and kind == "record:srv" and ref and not q:
        data = c.get("data")
        require(type(data) is dict and data == {"port": 9443} and type(data.get("port")) is int)
        return
    expected = dict(identity, comment=owner)
    if kind in ("zone_auth", "record:caa"):
        expected["disable"] = True
    elif kind == "record:a":
        expected["ipv4addr"] = "192.0.2.10"
    else:
        expected.update(target="alpha." + zone, port=8443, priority=10, weight=20)
    if kind == "record:caa":
        expected.update(ca_flag=0, ca_tag="issue", ca_value=";")
    if method == "POST" and c["mode"] == "run" and not ref and not q:
        data = c.get("data")
        require(type(data) is dict and data == expected)
        require(kind not in ("zone_auth", "record:caa") or type(data.get("disable")) is bool)
        require(kind != "record:caa" or type(data.get("ca_flag")) is int)
        require(kind != "record:srv" or all(type(data.get(key)) is int for key in ("port", "priority", "weight")))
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
