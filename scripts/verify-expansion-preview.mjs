import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
const require=createRequire(import.meta.url);
const {chromium}=require("/tmp/met-browser/node_modules/playwright");
const base="http://127.0.0.1:3000";
const out="expansion-evidence";
fs.mkdirSync(out,{recursive:true});
const records=JSON.parse(fs.readFileSync("data/market-research-preview.json","utf8")).records;
assert.equal(records.length,523);
const result={markets:[],redirects:[],states:[],browser:[]};
const check=async m=>{
 const r=await fetch(base+m.canonicalPath,{redirect:"manual",signal:AbortSignal.timeout(45000)});
 assert.equal(r.status,200,m.canonicalPath);
 const html=await r.text();
 assert.match(html,/<meta name="robots" content="[^"]*noindex/i,m.canonicalPath+" noindex");
 const ids=["city-hero","city-plans-section","city-content-section","city-research-section","city-faq-section"];
 let last=-1;
 for(const id of ids){const at=html.indexOf('data-testid="'+id+'"');assert.ok(at>last,m.canonicalPath+" missing or reordered "+id);last=at;}
 assert.ok(html.includes('data-testid="expansion-qa-notice"'),m.canonicalPath);
 assert.ok(html.includes('https://metroconet.com'+m.canonicalPath),m.canonicalPath+" canonical");
 const opposite=m.canonicalPath.startsWith("/city/")?"/metronet/"+m.slug:"/city/"+m.slug;
 const red=await fetch(base+opposite,{redirect:"manual",signal:AbortSignal.timeout(30000)});
 assert.equal(red.status,301,opposite);
 assert.equal(new URL(red.headers.get("location"),base).pathname,m.canonicalPath);
 await red.arrayBuffer();
 result.markets.push(m.canonicalPath);result.redirects.push(opposite);
};
try{
 for(let i=0;i<records.length;i+=12) await Promise.all(records.slice(i,i+12).map(check));
 const sitemap=await (await fetch(base+"/sitemap.xml")).text();
 assert.equal((sitemap.match(/<loc>/g)||[]).length,259);
 for(const m of records.filter(m=>!m.existingMarket)) assert.ok(!sitemap.includes("<loc>https://metroconet.com"+m.canonicalPath+"</loc>"),m.canonicalPath);
 const states=JSON.parse(fs.readFileSync("data/expansion-candidates.json","utf8")).records.map(m=>m.stateName);
 const stateSlugs=[...new Set([...states.map(s=>s.toLowerCase().replace(/\s+/g,"-")),"colorado","florida","iowa","illinois","indiana","kentucky","michigan","minnesota","north-carolina","nebraska","ohio","texas","virginia","wisconsin"])];
 assert.equal(stateSlugs.length,22);
 for(const slug of stateSlugs){const r=await fetch(base+"/metronet-state/"+slug);assert.equal(r.status,200,slug);const h=await r.text();assert.match(h,/<meta name="robots" content="[^"]*noindex/i,slug);result.states.push(slug);}
 const browser=await chromium.launch({headless:true});
 try{
  const slugs=["lexington","bloomington","indianapolis","tallahassee","tyler-tx","huber-heights-oh","kokomo-in","glendale-az","phoenix-az","medway","le-roy-il","geneva-mn"];
  for(const width of [320,390,768,1440]){
   const ctx=await browser.newContext({viewport:{width,height:width<768?844:1000},deviceScaleFactor:1,reducedMotion:"reduce"});
   await ctx.route("**/*",route=>new URL(route.request().url()).origin===base && route.request().method()==="GET"?route.continue():route.abort());
   for(const slug of slugs){
    const m=records.find(r=>r.slug===slug);assert.ok(m,slug);
    const page=await ctx.newPage();const errors=[];page.on("pageerror",e=>errors.push(String(e)));
    try{
     const r=await page.goto(base+m.canonicalPath,{waitUntil:"networkidle",timeout:45000});assert.equal(r.status(),200);
     assert.equal(await page.locator("h1").count(),1);
     const ids=["city-hero","city-plans-section","city-content-section","city-research-section","city-faq-section"];
     let prev=-1;for(const id of ids){const box=await page.getByTestId(id).boundingBox();assert.ok(box&&box.y>prev,id);prev=box.y;}
     assert.equal(await page.getByTestId("city-research-section").locator("tbody tr").count(),m.zipEvidence.length);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"page overflow");
     await page.screenshot({path:out+"/"+slug+"-"+width+"-viewport.png",animations:"disabled"});
     await page.getByTestId("city-research-section").scrollIntoViewIfNeeded();
     await page.screenshot({path:out+"/"+slug+"-"+width+"-research.png",animations:"disabled"});
     assert.equal(errors.length,0,errors.join("\n"));
     result.browser.push({slug,width,status:"pass"});
    }finally{await page.close();}
   }
   await ctx.close();
  }
 }finally{await browser.close();}
 console.log("PASS: "+result.markets.length+" canonical markets, "+result.redirects.length+" redirects, "+result.states.length+" state routes, "+result.browser.length+" browser checks; no new sitemap entries");
}finally{fs.writeFileSync(out+"/validation.json",JSON.stringify(result,null,2));}
