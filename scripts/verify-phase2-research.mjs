import fs from "node:fs";
import assert from "node:assert/strict";
const read = path => fs.readFileSync(path,"utf8");
const rows = read("research/market-research-audit.csv").trim().split(/\r?\n/);
const headers = rows.shift().split(",");
const market = rows.map(line => {
  const values = line.split(",");
  assert.equal(values.length, headers.length, line);
  return Object.fromEntries(headers.map((h,i)=>[h,values[i]]));
});
const registry = JSON.parse(read("data/expansion-candidates.json")).records;
const sourceReview = JSON.parse(read("research/current-source-review-wave1.json")).sources;
const count = fn => market.filter(fn).length;
assert.equal(market.length,523);
assert.equal(new Set(market.map(m=>m.marketKey)).size,523);
assert.equal(new Set(market.map(m=>m.canonicalPath)).size,523);
assert.equal(count(m=>m.existingMarket==="True"),234);
assert.equal(registry.length,289);
const candidates = new Map(market.filter(m=>m.existingMarket==="False").map(m=>[m.marketKey,m]));
for(const c of registry){
  const m=candidates.get(c.slug);
  assert.ok(m,c.slug);
  assert.equal(c.city,m.city,c.slug);
  assert.equal(c.state,m.state,c.slug);
  assert.equal(c.zips.length,Number(m.directZIPCount),c.slug);
  assert.equal(c.reportedZipLocationSum,Number(m.allAssociatedZIPLocationSumNonAdditive),c.slug);
  assert.equal(m.canonicalPath,"/city/"+c.slug);
  assert.equal(c.retailEligibility,"unverified");
  assert.equal(c.publication,"hold");
  assert.equal(new Set(c.zips).size,c.zips.length,c.slug);
  for(const z of c.zips) assert.match(z,/^\d{5}$/);
}
for(const m of market) {
  assert.ok(+m.primaryZIPCount<=+m.directZIPCount,m.marketKey);
  assert.ok(+m.primaryReportedZIPLocationSum<=+m.allAssociatedZIPLocationSumNonAdditive,m.marketKey);
}
assert.equal(market.reduce((s,m)=>s+Number(m.directZIPCount),0),849);
assert.equal(count(m=>+m.primaryZIPCount>0),389);
assert.equal(count(m=>+m.directZIPCount>0&&+m.primaryZIPCount===0),119);
assert.equal(count(m=>+m.directZIPCount===0),15);
const paths=new Set(market.map(m=>m.canonicalPath));
for(const s of sourceReview){
  assert.ok(paths.has("/city/"+s.slug)||paths.has("/metronet/"+s.slug),s.slug);
  assert.equal(new URL(s.url).protocol,"https:");
  assert.equal(s.retailEligibility,"unverified");
  assert.ok(s.fact&&s.limitation&&s.reviewed);
}
const result={markets:market.length,existing:234,candidates:289,primaryZipEvidence:389,sharedOnly:119,noZipEvidence:15,censusMatched:count(m=>m.censusMatch==="True"),externalResearchArchived:count(m=>m.externalContextArchived==="True"),archivedReferences:market.reduce((n,m)=>n+Number(m.externalSourceCount),0),independentlyCorroboratedFacts:sourceReview.length,newMarketsApprovedForPublication:0,sourceReviewComplete:false};
fs.mkdirSync("research-evidence",{recursive:true});
fs.writeFileSync("research-evidence/phase2-audit.json",JSON.stringify(result,null,2)+"\n");
console.log(JSON.stringify(result,null,2));
console.log("PASS: archived market registry and research audit are consistent. Editorial and retailer-eligibility review remains outstanding.");
