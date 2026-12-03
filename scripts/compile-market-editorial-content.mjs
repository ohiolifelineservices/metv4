import fs from "node:fs";
const read = path => JSON.parse(fs.readFileSync(path,"utf8"));
function compile(archive,provenance,batches){
 const byPath=new Map(provenance.marketRecords.map(x=>[x.canonicalPath,x]));
 const facts=new Map();
 const append=(key,entry)=>{if(!facts.has(key))facts.set(key,[]);facts.get(key).push(entry)};
 const safeURL=url=>typeof url==="string" && /^https:\/\/[a-z0-9][a-z0-9.-]*(?::[0-9]+)?(?:[/?#]|$)/i.test(url) && !/\s/.test(url);
 for(const f of provenance.factAssociations)if(f.statement&&safeURL(f.url))append(f.marketKey,{text:f.statement,url:f.url,limitation:f.limitation??"",retrieval:f.retrieval??"archived",kind:"archived-local-source"});
 for(const b of batches)for(const f of b.records)if(f.fact&&safeURL(f.sourceUrl))append(f.marketKey,{text:f.fact,url:f.sourceUrl,limitation:f.limitation??"",retrieval:f.retrieval??"archived",kind:f.evidenceType,otherSources:(f.otherRetrievedSources??[]).filter(safeURL)});
 const marketByKey=new Map(provenance.marketRecords.map(x=>[x.marketKey,x]));
 const seen=new Set();
 const records=archive.records.map(m=>{
  const p=byPath.get(m.canonicalPath);
  if(!p||p.existingMarket!==m.existingMarket||seen.has(m.slug))throw Error("Market join failed: "+m.slug);
  seen.add(m.slug);
  const notes=facts.get(p.marketKey)??[];
  const localNotes=[...new Map(notes.map(n=>[n.url+"\n"+n.text,n])).values()];
  const nearby=m.nearbyCensusPlaces.map(n=>({name:n.name,distanceMiles:n.distanceMiles,path:marketByKey.get(n.marketKey)?.canonicalPath??null,existingMarket:marketByKey.get(n.marketKey)?.existingMarket??false}));
  const directoryURL=["named-directory-entry","explicit-combined-directory-entry"].includes(p.officialDirectoryStatus)&&safeURL(p.officialDirectoryUrl)?p.officialDirectoryUrl:null;
  const eligibleForReleaseReview=!m.existingMarket&&Boolean(directoryURL);
  return {slug:m.slug,marketKey:p.marketKey,canonicalPath:m.canonicalPath,existingMarket:m.existingMarket,directoryURL,evidenceTier:p.evidenceTier,releaseTrack:m.existingMarket?"retain-existing":eligibleForReleaseReview?"directory-listed-candidate":"additional-evidence-candidate",nearby,localNotes};
 });
 if(records.length!==523||records.filter(m=>m.existingMarket).length!==234||batches.flatMap(b=>b.records).length!==165||new Set(batches.flatMap(b=>b.records.map(x=>x.marketKey))).size!==165)throw Error("Inventory mismatch");
 return {source:"Recovered market archive and saved Phase 2 research. Local notes remain editorial drafts, not independently reverified or approved for publication.",records,summary:{markets:records.length,existing:records.filter(x=>x.existingMarket).length,candidates:records.filter(x=>!x.existingMarket).length,marketsWithLocalNotes:records.filter(x=>x.localNotes.length).length,localNotes:records.reduce((n,x)=>n+x.localNotes.length,0),directoryListedCandidates:records.filter(x=>x.releaseTrack==="directory-listed-candidate").length,additionalEvidenceCandidates:records.filter(x=>x.releaseTrack==="additional-evidence-candidate").length}};
}
const result=compile(read("data/market-research-preview.json"),read("research/phase2-market-provenance-audit-20261203.json"),["01-50","02-50","03-50","04-final15"].map(x=>read("research/phase2-geographic-gap-batch"+x+".json")));
fs.writeFileSync("data/market-editorial-content.json",JSON.stringify(result)+"\n");
console.log(result.summary);
