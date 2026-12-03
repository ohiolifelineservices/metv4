import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import vm from "node:vm";
import ts from "typescript";

const BASE = "d6da037abdb40f89ed69747ab0fe25a253a67532";
const original = (path) => execFileSync("git", ["show", BASE + ":" + path], {encoding:"utf8"});
const current = (path) => fs.readFileSync(path,"utf8");
function load(source, imports = {}, env = {}) {
  const module = {exports:{}};
  const js = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  vm.runInNewContext(js,{module,exports:module.exports,process:{env},require:(name)=>{assert.ok(name in imports, name);return imports[name];}});
  return module.exports;
}
const old = load(original("lib/city-data.ts"));
const inventory = JSON.parse(current("data/expansion-candidates.json"));
const release = JSON.parse(current("data/directory-release.json"));
const guides = JSON.parse(current("data/market-guide-release.json"));
const cityImports = {"../data/expansion-candidates.json":inventory,"../data/directory-release.json":{default:release},"../data/market-guide-release.json":{default:guides}};
const productionSource = current("lib/city-data.ts");
const production = load(productionSource,cityImports);
assert.equal(production.getAllCitySlugs().length,523);
assert.equal(production.getAllStateSlugs().length,22);
assert.equal(production.getIndexableCitySlugs().length,523);
assert.equal(production.getIndexableStateSlugs().length,22);
// Test-only reconstruction of the previous gated inventory, to preserve all legacy route checks.
const legacySource = productionSource
  .replace('export const EXPANSION_PREVIEW: boolean = false','export const EXPANSION_PREVIEW = process.env.NEXT_PUBLIC_METROCONET_EXPANSION_PREVIEW === "1"')
  .replace('export const DIRECTORY_RELEASE: boolean = true','export const DIRECTORY_RELEASE = process.env.NEXT_PUBLIC_METROCONET_DIRECTORY_RELEASE === "1"')
  .replace('export const GUIDE_RELEASE: boolean = true','export const GUIDE_RELEASE = process.env.NEXT_PUBLIC_METROCONET_GUIDE_RELEASE === "1"');
const data = load(legacySource,cityImports);
const map = load(current("lib/canonical-map.ts"));
const origMap = load(original("lib/canonical-map.ts"));
const marketMap = (d,m) => Object.fromEntries(d.getAllCitiesWithStates().map(({city,state})=>[city+":"+state,m.getCanonicalCityPath(d.cityToSlug(city,state))]));
const expected = marketMap(old,origMap);
assert.equal(Object.keys(expected).length,234);
assert.deepEqual(marketMap(data,map),expected);
assert.equal(new Set(Object.values(expected)).size,234);
assert.equal(Object.values(expected).filter(p=>p.startsWith("/metronet/")).length,42);
assert.equal(data.getAllStateSlugs().length,14);
const preview = load(legacySource,cityImports,{NEXT_PUBLIC_METROCONET_EXPANSION_PREVIEW:"1"});
assert.equal(preview.getAllCitySlugs().length,523);
assert.equal(preview.getAllStateSlugs().length,22);
assert.deepEqual(new Set(preview.getIndexableCitySlugs()),new Set(data.getAllCitySlugs()));
assert.deepEqual(new Set(preview.getIndexableStateSlugs()),new Set(data.getAllStateSlugs()));
for(const {city,state} of old.getAllCitiesWithStates()) assert.equal(preview.cityToSlug(city,state),old.cityToSlug(city,state));
for(const r of inventory.records) assert.equal(preview.cityToSlug(r.city,r.stateName),r.slug);
const expanded = load(legacySource.replace('Texas: ["Bryan"]','Texas: ["Bryan", "Austin", "Richmond", "Lafayette"]'),cityImports);
assert.equal(expanded.getAllCitySlugs().length,237);
for(const {city,state} of old.getAllCitiesWithStates()) assert.equal(expanded.cityToSlug(city,state),old.cityToSlug(city,state));
for(const city of ["Austin","Richmond","Lafayette"]) assert.equal(expanded.cityToSlug(city,"Texas"),city.toLowerCase()+"-tx");
const nextResponse={next:()=>({status:200}),redirect:(url,status)=>({status,location:url.pathname})};
const middleware=load(current("middleware.ts"),{"next/server":{NextResponse:nextResponse},"./lib/canonical-map":map,"./lib/city-data":data}).middleware;
const invoke=(path)=>middleware({nextUrl:{pathname:path,clone:()=>new URL("https://metroconet.com"+path)}});
const aliases=Object.keys(map.COLLISION_REDIRECTS);
const routes=[];
for(const slug of [...data.getAllCitySlugs(),...aliases]) for(const family of ["city","metronet"]) {
  const path="/"+family+"/"+slug;
  const target=map.getCanonicalCityPath(map.resolveCollisionSlug(slug));
  const res=invoke(path);
  assert.equal(res.status,path===target?200:301,path);
  if(path!==target){assert.equal(res.location,target);assert.equal(invoke(target).status,200);}
  routes.push({path,target,status:res.status});
}
assert.equal(routes.length,474);
assert.equal(routes.filter(r=>r.status===301).length,240);
const unknown=["/city/not-a-real-market","/metronet/not-a-real-market","/city/lexington-ky","/metronet/lexington-ky","/city/constructor","/metronet/constructor","/city/toString","/city/__proto__","/metronet/hasOwnProperty"];
for(const path of unknown) assert.equal(invoke(path).status,200,"unknown must reach route-level 404");
assert.equal(data.getStateForSlug("lexington-ky"),undefined);
for(const slug of aliases) assert.ok(data.getStateForSlug(map.resolveCollisionSlug(slug)));
const page=current("app/city/[slug]/page.tsx");
for(const marker of ["<PlanCards />","<HeroConversionCtas","<MarketResearchSection slug={slug} />", "city-faq-section","city-bottom-cta","city-sidebar-cta"]) assert.ok(page.includes(marker),marker);
for(const file of ["components/order-form.tsx","components/order-form-context.tsx","components/plan-cards.tsx","lib/commercial-data.ts"]) assert.equal(current(file),original(file),file+" commercial regression");
const released=load(legacySource,cityImports,{NEXT_PUBLIC_METROCONET_DIRECTORY_RELEASE:"1"});
assert.equal(release.slugs.length,89);
assert.equal(released.getAllCitySlugs().length,323);
assert.equal(released.getIndexableCitySlugs().length,323);
for(const [identity,path] of Object.entries(expected)) assert.equal(marketMap(released,map)[identity],path,identity);
for(const slug of release.slugs) assert.ok(released.getStateForSlug(slug),slug);
for(const r of inventory.records.filter(r=>!release.slugs.includes(r.slug))) assert.equal(released.getStateForSlug(r.slug),undefined,r.slug);
const bothReleased=production;
for(const [identity,path] of Object.entries(expected)) assert.equal(marketMap(production,map)[identity],path,identity);
const withStaleFlags=load(productionSource,cityImports,{NEXT_PUBLIC_METROCONET_DIRECTORY_RELEASE:"0",NEXT_PUBLIC_METROCONET_GUIDE_RELEASE:"0",NEXT_PUBLIC_METROCONET_EXPANSION_PREVIEW:"1"});
assert.equal(withStaleFlags.getIndexableCitySlugs().length,523);
assert.equal(withStaleFlags.getIndexableStateSlugs().length,22);
assert.equal(guides.slugs.length,200);
assert.equal(new Set([...release.slugs,...guides.slugs]).size,289);
assert.equal(bothReleased.getAllCitySlugs().length,523);
assert.equal(bothReleased.getIndexableCitySlugs().length,523);
for(const slug of guides.slugs) assert.ok(bothReleased.getStateForSlug(slug),slug);
for(const r of inventory.records.filter(r=>![...release.slugs,...guides.slugs].includes(r.slug))) assert.equal(bothReleased.getStateForSlug(r.slug),undefined,r.slug);
const guideSitemap=load(current("app/sitemap.ts"),{"@/lib/city-data":bothReleased,"@/lib/canonical-map":map}).default();
for(const slug of guides.slugs) assert.ok(guideSitemap.some(x=>x.url==="https://metroconet.com"+map.getCanonicalCityPath(slug)),slug);
assert.equal(guideSitemap.length,556);
assert.equal(new Set(guideSitemap.map(x=>x.url)).size,556);
const seoContext=JSON.parse(current("data/market-seo-context.json")).records;
const metadata=load(current("lib/seo-metadata.ts"),{"@/lib/city-data":bothReleased});
const titleSet=new Set();
for(const row of seoContext){const m=metadata.cityMetadata(row.slug,row.city,row.state,row.canonicalPath);assert.equal(m.title,`Metronet ${row.city}, ${row.state} | Order Today – First Month FREE`);assert.ok(/first month FREE/i.test(m.description),row.slug);assert.ok(!/\$60|T-Mobile|Go Metro/i.test(m.title+" "+m.description),row.slug);assert.equal(m.alternates.canonical,"https://metroconet.com"+row.canonicalPath);assert.equal(m.openGraph.title,m.title);assert.equal(m.twitter.title,m.title);titleSet.add(m.title);}
assert.equal(titleSet.size,523);
for(const slug of bothReleased.getAllStateSlugs()){const state=bothReleased.slugToState(slug);const m=metadata.stateMetadata(slug,state);assert.equal(m.title,`Metronet ${state} | Order Today – First Month FREE`);assert.ok(!/\$60|T-Mobile|Go Metro/i.test(m.title+" "+m.description));}
assert.equal(seoContext.length,523);
assert.equal(new Set(seoContext.map(x=>x.slug)).size,523);
const allMarketPaths=new Set(bothReleased.getAllCitySlugs().map(s=>map.getCanonicalCityPath(s)));
for(const row of seoContext){assert.ok(allMarketPaths.has(row.canonicalPath),row.slug);for(const near of row.nearby) assert.ok(allMarketPaths.has(near.path),near.path);}
assert.ok(page.includes("...localMarketFaqs(slug)") && page.includes("marketWebPageSchema("));
const localHighlights=JSON.parse(current("data/local-market-highlights.json")).records;
for(const slug of guides.slugs) assert.ok(localHighlights.some(x=>x.slug===slug&&x.text&&x.url),slug);
const combinedPreview=load(legacySource,cityImports,{NEXT_PUBLIC_METROCONET_DIRECTORY_RELEASE:"1",NEXT_PUBLIC_METROCONET_EXPANSION_PREVIEW:"1"});
assert.equal(combinedPreview.getAllCitySlugs().length,523);
assert.equal(combinedPreview.getIndexableCitySlugs().length,234);
assert.deepEqual(Array.from(map.METRONET_CANONICAL_SLUGS),Array.from(origMap.METRONET_CANONICAL_SLUGS));
assert.equal(JSON.stringify(map.COLLISION_REDIRECTS),JSON.stringify(origMap.COLLISION_REDIRECTS));
for(const slug of ["constructor","toString","__proto__","hasOwnProperty"]) {assert.equal(map.resolveCollisionSlug(slug),slug);assert.equal(data.getStateForSlug(slug),undefined);assert.equal(map.getCanonicalCityPath(slug),"/city/"+slug);}
const originalSitemap=load(original("app/sitemap.ts"),{"@/lib/city-data":old,"@/lib/canonical-map":origMap}).default();
assert.ok(originalSitemap.every(x=>guideSitemap.some(y=>x.url===y.url)),"original sitemap URL preservation");
const updated=guideSitemap.filter(x=>x.lastModified==="2026-12-03");
assert.equal(updated.length,551);
for(const slug of bothReleased.getAllCitySlugs()){const entry=guideSitemap.find(x=>x.url==="https://metroconet.com"+map.getCanonicalCityPath(slug));assert.equal(entry.lastModified,"2026-12-03");assert.equal(entry.priority,bothReleased.PRIORITY_MARKET_SLUGS.includes(slug)?0.9:0.8);}
for(const url of ["/support","/contact-us","/careers","/privacy-policy","/terms-and-conditions"])assert.equal(guideSitemap.find(x=>x.url==="https://metroconet.com"+url).lastModified,undefined);
const sitemap=load(current("app/sitemap.ts"),{"@/lib/city-data":data,"@/lib/canonical-map":map}).default();
assert.equal(sitemap.length,259);
const previewSitemap=load(current("app/sitemap.ts"),{"@/lib/city-data":preview,"@/lib/canonical-map":map}).default();
assert.deepEqual(JSON.stringify(previewSitemap),JSON.stringify(sitemap));
assert.equal(new Set(sitemap.map(x=>x.url)).size,259);
const paths=sitemap.map(x=>new URL(x.url).pathname);
for(const target of Object.values(expected)) assert.ok(paths.includes(target),target);
for(const r of routes.filter(r=>r.status===301)) assert.ok(!paths.includes(r.path),r.path);
const releaseSitemap=load(current("app/sitemap.ts"),{"@/lib/city-data":released,"@/lib/canonical-map":map}).default();
assert.equal(releaseSitemap.length,11+released.getIndexableStateSlugs().length+323);
for(const slug of release.slugs) assert.ok(releaseSitemap.some(x=>x.url==="https://metroconet.com"+map.getCanonicalCityPath(slug)),slug);
console.log("PASS: 234 stable routes, 523 default production markets, sitemap and commercial components");
if(process.argv.includes("--http")){
  const base="http://127.0.0.1:3000";
  const check=async(r)=>{
    const res=await fetch(base+r.path,{redirect:"manual",signal:AbortSignal.timeout(30000)});
    assert.equal(res.status,r.status,r.path);
    if(r.status===301){assert.equal(new URL(res.headers.get("location"),base).pathname,r.target);await res.arrayBuffer();}
    else {
      const html=await res.text();
      assert.ok(html.includes('rel="canonical"') && html.includes('https://metroconet.com'+r.target),r.path+" canonical");
      assert.ok(html.includes('data-testid="city-research-section"'),r.path+" local research missing");
      assert.ok(!html.includes('data-testid="market-editorial-draft"'),r.path+" preview notes leaked");
      assert.ok(!html.includes('data-testid="expansion-qa-notice"'),r.path+" preview notice leaked");
      assert.ok(html.includes('data-testid="city-hero"') && html.includes('data-testid="city-plans-section"'),r.path+" conversion sections");
      assert.ok(html.indexOf('data-testid="city-hero"')<html.indexOf('data-testid="city-plans-section"'),r.path+" hierarchy");
    }
  };
  for(let i=0;i<routes.length;i+=8) await Promise.all(routes.slice(i,i+8).map(check));
  for(const path of unknown){const r=await fetch(base+path,{redirect:"manual"});assert.equal(r.status,404,path);await r.arrayBuffer();}
  const sm=await fetch(base+"/sitemap.xml");assert.equal(sm.status,200);const xml=await sm.text();assert.equal((xml.match(/<loc>/g)||[]).length,556);for(const {url} of guideSitemap) assert.ok(xml.includes("<loc>"+url+"</loc>"),url);
  for(const path of ["/","/plans-pricing","/check-availability","/promotions","/metronet-state/texas"]){const res=await fetch(base+path);assert.equal(res.status,200,path);await res.arrayBuffer();}
  console.log("PASS: all 474 HTTP routes, 9 invalid routes, 556 live sitemap URLs, 5 commercial smoke pages");
}
