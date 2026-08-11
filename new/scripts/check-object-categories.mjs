import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.resolve(__dirname, "../src");
const distRoot = path.resolve(__dirname, "../dist");
const objects = JSON.parse(fs.readFileSync(path.join(srcRoot, "data/objects.json"), "utf8"));
const failures = [];

const categories = ["dns", "dhcp", "traffic-control", "discovery", "cloud", "security", "administration", "other"];
const categoryLabels = new Map([
  ["dns", "DNS"],
  ["dhcp", "DHCP"],
  ["traffic-control", "Traffic Control"],
  ["discovery", "Discovery"],
  ["cloud", "Cloud"],
  ["security", "Security"],
  ["administration", "Administration"],
  ["other", "Other / Needs Review"]
]);
const cloudSubcategories = new Map([["aws", "AWS"], ["gcp", "GCP"], ["azure", "Azure"]]);

function category(id, subcategoryId) {
  return { categoryId: id, category: categoryLabels.get(id), subcategoryId, subcategory: subcategoryId ? cloudSubcategories.get(subcategoryId) : undefined };
}

function expectedCategory(objectName) {
  if (objectName === "dtc" || objectName.startsWith("dtc:") || objectName === "record:dtclbdn") return category("traffic-control");
  if (objectName === "discovery" || objectName.startsWith("discovery:") || ["discoverytask", "network_discovery", "vdiscoverytask"].includes(objectName)) return category("discovery");
  if (objectName.startsWith("aws")) return category("cloud", "aws");
  if (objectName.startsWith("gcp")) return category("cloud", "gcp");
  if (objectName.startsWith("azure")) return category("cloud", "azure");
  if (
    objectName.startsWith("threat") || objectName.startsWith("parentalcontrol:") || objectName.startsWith("grid:threat") || objectName.startsWith("member:threat") || objectName.startsWith("hsm:") ||
    ["ad_auth_service", "authpolicy", "cacertificate", "captiveportal", "certificate:authservice", "dxl:endpoint", "kerberoskey", "ldap_auth_service", "localuser:authservice", "outbound:cloudclient", "pxgrid:endpoint", "radius:authservice", "saml:authservice", "snmpuser", "syslog:endpoint", "tacacsplus:authservice", "taxii"].includes(objectName)
  ) return category("security");
  if (
    objectName.startsWith("record:") || objectName.startsWith("sharedrecord:") || objectName.startsWith("zone_") || objectName.startsWith("nsgroup") || objectName.startsWith("ddns:") ||
    ["allnsgroup", "allrecords", "allrpzrecords", "dns64group", "grid:dns", "hostnamerewritepolicy", "member:dns", "msserver:dns", "orderedresponsepolicyzones", "recordnamepolicy", "sharedrecordgroup", "superhost", "superhostchild", "view"].includes(objectName)
  ) return category("dns");
  if (
    objectName.startsWith("dhcp") || objectName.startsWith("ipv6") || objectName.startsWith("filter") || objectName.startsWith("fixedaddress") || objectName.startsWith("range") ||
    ["fingerprint", "grid:dhcpproperties", "ipam:statistics", "ipv4address", "lease", "macfilteraddress", "member:dhcpproperties", "msserver:dhcp", "mssuperscope", "network", "networkcontainer", "networktemplate", "networkview", "orderedranges", "roaminghost", "sharednetwork"].includes(objectName)
  ) return category("dhcp");
  if (
    objectName.startsWith("admin") || objectName.startsWith("grid") || objectName.startsWith("member") || objectName.startsWith("license") || objectName.startsWith("upgrade") || objectName.startsWith("smartfolder:") || objectName.startsWith("notification:") || objectName.startsWith("rir") || objectName.startsWith("vlan") || objectName.startsWith("msserver") ||
    ["allendpoints", "approvalworkflow", "bfdtemplate", "bulkhost", "bulkhostnametemplate", "capacityreport", "csvimporttask", "datacollectioncluster", "db_objects", "dbsnapshot", "deleted_objects", "distributionschedule", "extensibleattributedef", "federatedrealms", "fedipamop", "fileop", "ftpuser", "gmcgroup", "gmcschedule", "mastergrid", "multiregions", "namedacl", "natgroup", "networkuser", "permission", "request", "restartservicestatus", "ruleset", "scavengingtask", "scheduledtask", "search", "tftpfiledir", "userprofile"].includes(objectName)
  ) return category("administration");
  return category("other");
}

for (const object of objects) {
  const expected = expectedCategory(object.objectName);
  if (!categories.includes(object.categoryId)) failures.push(`${object.objectName}: invalid categoryId ${object.categoryId}`);
  if (object.category !== categoryLabels.get(object.categoryId)) failures.push(`${object.objectName}: category label mismatch`);
  if (object.categoryId !== expected.categoryId) failures.push(`${object.objectName}: expected ${expected.categoryId}, got ${object.categoryId}`);
  if (object.categoryId === "cloud") {
    if (!object.subcategoryId || !cloudSubcategories.has(object.subcategoryId)) failures.push(`${object.objectName}: cloud object missing valid subcategory`);
    if (object.subcategoryId !== expected.subcategoryId) failures.push(`${object.objectName}: expected cloud subcategory ${expected.subcategoryId}, got ${object.subcategoryId}`);
    if (object.subcategory !== cloudSubcategories.get(object.subcategoryId)) failures.push(`${object.objectName}: cloud subcategory label mismatch`);
  } else if (object.subcategoryId || object.subcategory) {
    failures.push(`${object.objectName}: non-cloud object should not have subcategory metadata`);
  }
}

const total = categories.reduce((sum, categoryId) => sum + objects.filter((object) => object.categoryId === categoryId).length, 0);
if (total !== objects.length) failures.push(`categorized object count ${total} does not equal total ${objects.length}`);

const cloudTotal = objects.filter((object) => object.categoryId === "cloud").length;
const cloudSubTotal = [...cloudSubcategories.keys()].reduce((sum, subcategoryId) => sum + objects.filter((object) => object.subcategoryId === subcategoryId).length, 0);
if (cloudTotal !== cloudSubTotal) failures.push(`cloud object count ${cloudTotal} does not equal cloud subcategory total ${cloudSubTotal}`);

const indexHtml = path.join(distRoot, "reference/objects/index.html");
if (fs.existsSync(indexHtml)) {
  const html = fs.readFileSync(indexHtml, "utf8");
  for (const [categoryId, label] of categoryLabels) {
    if (!html.includes(`id="objects-${categoryId}"`)) failures.push(`object index missing category section ${label}`);
  }
  for (const [subcategoryId, label] of cloudSubcategories) {
    if (!html.includes(`id="objects-cloud-${subcategoryId}"`)) failures.push(`object index missing cloud subcategory ${label}`);
  }
  if (!/Other \/ Needs Review[\s\S]*\(0\)/.test(html) && !html.includes('id="objects-other"')) failures.push("object index must keep Other / Needs Review visible");
}

if (failures.length) {
  failures.slice(0, 50).forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log(`Object category checks passed for ${objects.length} objects.`);
