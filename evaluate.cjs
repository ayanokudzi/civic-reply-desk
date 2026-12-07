const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const {draft,version} = require("./engine.js");
const dir = path.join(__dirname,"evidence");
const summary = ["dataset,release,frozen_sha256,n,passes,rate,threshold,decision"];
const failures = ["dataset,id,expected,selected,cause"];
for (const dataset of ["frozen","pilot"]) {
  const bytes = fs.readFileSync(path.join(dir,dataset+".json"));
  const hash=crypto.createHash("sha256").update(bytes).digest("hex");
  const manifest=JSON.parse(fs.readFileSync(path.join(dir,"manifest.json")));
  if (hash!==manifest[dataset]) throw Error("Dataset fingerprint mismatch: "+dataset);
  const rows=JSON.parse(bytes);
  const lines=["id,expected,selected,state,pass"];
  let passes=0;
  for (const row of rows) {
    const out=draft(row.request,row.facts);
    const pass = out.state==="Officer review" && out.template===row.expected_template && row.required.every(value=>out.text.includes(value));
    if (pass) passes++;
    else failures.push([dataset,row.id,row.expected_template,out.template,out.reason.startsWith("No matching")?"Unrecognised phrasing":out.state==="Manual review"?"Missing or conflicting facts":out.template!==row.expected_template?"Wrong template":"Required answer content missing"].join(","));
    lines.push([row.id,row.expected_template,out.template,out.state,Number(pass)].join(","));
  }
  fs.writeFileSync(path.join(dir,dataset+"-scores.csv"),lines.join("\n")+"\n");
  summary.push([dataset,version,hash,rows.length,passes,(passes/rows.length).toFixed(4),0.92,passes/rows.length>=0.92?"meets":"below"].join(","));
}
fs.writeFileSync(path.join(dir,"results.csv"),summary.join("\n")+"\n");
fs.writeFileSync(path.join(dir,"failures.csv"),failures.join("\n")+"\n");
console.log(summary.join("\n"));
