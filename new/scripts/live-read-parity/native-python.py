"""Direct stdlib transport. Stdout is a private bounded IPC pipe to harness.mjs."""
import base64
import json
import os
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request

CAP = 1024 * 1024
HOST = "10.113.21.86"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def request_spec(env):
    if env.get("WAPI_HOST") != HOST or (env.get("WAPI_VERSION") or "2.14") != "2.14":
        raise ValueError()
    user, password = env["WAPI_USERNAME"], env["WAPI_PASSWORD"]
    if not user or not password or ":" in user or any(c in user + password for c in "\r\n\0"):
        raise ValueError()
    view = env.get("WAPI_LAB_VIEW") or "default"
    if len(view) > 256 or any(ord(c) < 32 or ord(c) == 127 for c in view):
        raise ValueError()
    index = env["WAPI_READ_INDEX"]
    if index not in ("0", "1", "2", "3", "4", "5", "6", "7") or env.get("WAPI_ALLOW_INSECURE_TLS", "0") not in ("", "0", "1"):
        raise ValueError()
    route = "/wapi/v2.14/?_schema=1&_schema_version=2" if index == "0" else (
        "/wapi/v2.14/view?name=" + urllib.parse.quote(view, safe="")
        + "&_max_results=2&_return_fields=name")
    if index in ("2", "3", "4"):
        route += ",is_default"
    if index == "5":
        route += ",max_cache_ttl,use_max_cache_ttl"
    if index in ("3", "4"):
        route += "&is_default=" + ("true" if index == "3" else "false")
    if index == "6":
        route = "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default"
    if index == "7":
        route = "/wapi/v2.14/networkview?is_default=true&_max_results=2&_return_fields=is_default,associated_dns_views"
    authorization = "Basic " + base64.b64encode((user + ":" + password).encode()).decode("ascii")
    return urllib.request.Request("https://" + HOST + route, headers={"Authorization": authorization}, method="GET")


def fetch(env, opener=None):
    request = request_spec(env)
    if opener is None:
        context = ssl.create_default_context()
        if env.get("WAPI_ALLOW_INSECURE_TLS") == "1":
            context.check_hostname = False
            context.verify_mode = ssl.CERT_NONE
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}), NoRedirect(),
                                            urllib.request.HTTPSHandler(context=context))
    try:
        response = opener.open(request, timeout=15)
    except urllib.error.HTTPError as error:
        response = error
    with response:
        if response.status != 200:
            return b"\n" + str(response.status).encode("ascii")
        body = response.read(CAP + 1)
        if len(body) > CAP:
            raise ValueError()
        index = env["WAPI_READ_INDEX"]
        if index in ("2", "3", "4", "5", "6", "7"):
            value = json.loads(body.decode("utf-8", errors="strict"))
            if type(value) is not list or len(value) > 1 or (index in ("2", "5", "6", "7") and len(value) != 1):
                raise ValueError()
            for row in value:
                if index == "7":
                    if (type(row) is not dict or set(row) - {"is_default", "associated_dns_views", "_ref"}
                            or row.get("is_default") is not True
                            or type(row.get("associated_dns_views")) is not list
                            or not all(type(x) is str for x in row["associated_dns_views"])):
                        raise ValueError()
                    continue
                if index == "6":
                    if (type(row) is not dict or set(row) - {"is_default", "_ref"}
                            or row.get("is_default") is not True):
                        raise ValueError()
                    continue
                if index == "5":
                    if (type(row) is not dict
                            or set(row) - {"name", "max_cache_ttl", "use_max_cache_ttl", "_ref"}
                            or row.get("name") != (env.get("WAPI_LAB_VIEW") or "default")
                            or type(row.get("use_max_cache_ttl")) is not bool):
                        raise ValueError()
                    ttl = row.get("max_cache_ttl")
                    if type(ttl) not in (int, float) or not 0 <= ttl <= 4294967295 or ttl != int(ttl):
                        raise ValueError()
                    continue
                if (type(row) is not dict
                        or set(row) - {"name", "is_default", "_ref"}
                        or row.get("name") != (env.get("WAPI_LAB_VIEW") or "default")
                        or type(row.get("is_default")) is not bool
                        or (index in ("3", "4") and row["is_default"] != (index == "3"))):
                    raise ValueError()
        return body + b"\n200"


if __name__ == "__main__":
    try:
        sys.stdout.buffer.write(fetch(os.environ))
    except BaseException:
        sys.exit(1)
