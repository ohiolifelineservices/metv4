import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("/tmp/met-browser/node_modules/playwright");
const base = "http://127.0.0.1:3000";
const out = "phase1-evidence";
await fs.mkdir(out,{recursive:true});
const pages = [
  ["/","home",null,"home-plans-section"],
  ["/city/lexington","lexington","city-hero","city-plans-section"],
  ["/city/bloomington","bloomington","city-hero","city-plans-section"],
  ["/city/ames","ames","city-hero","city-plans-section"],
  ["/metronet/tallahassee","tallahassee","city-hero","city-plans-section"],
  ["/metronet/le-roy","le-roy-il","city-hero","city-plans-section"],
  ["/city/geneva-mn","geneva-mn","city-hero","city-plans-section"],
  ["/metronet-state/texas","texas","state-hero","state-plans-section"],
  ["/plans-pricing","plans","plans-pricing-hero","plans-pricing-cards-section"],
  ["/check-availability","availability","availability-hero","availability-plans-preview"],
  ["/promotions","promotions","promotions-hero","promotions-plans-section"]
];
const widths=[320,390,768,1440];
const report=[], failures=[];
const browser=await chromium.launch({headless:true});
try {
  for(const width of widths){
    const context=await browser.newContext({viewport:{width,height:width<768?844:1000},deviceScaleFactor:1,reducedMotion:"reduce"});
    // Keep validation local. Never send a real lead, analytics event or availability request.
    await context.route("**/*",route=>{
      const url=new URL(route.request().url());
      if(url.origin===base) return route.continue();
      return route.abort();
    });
    for(const [path,name,heroId,plansId] of pages){
      const page=await context.newPage();
      const record={path,width,errors:[]};
      page.on("pageerror",err=>record.errors.push(String(err)));
      try{
        const response=await page.goto(base+path,{waitUntil:"networkidle",timeout:45000});
        assert.equal(response.status(),200);
        await page.evaluate(()=>document.fonts.ready);
        const heading=page.locator("h1");
        assert.equal(await heading.count(),1,"expected one H1");
        record.heading=await heading.innerText();
        if(name==="le-roy-il") assert.match(record.heading,/Le Roy, IL/i);
        if(name==="geneva-mn") assert.match(record.heading,/Geneva, MN/i);
        const plans=page.getByTestId(plansId);
        await plans.waitFor({state:"attached"});
        if(heroId){
          const hero=page.getByTestId(heroId);
          await hero.waitFor({state:"attached"});
          const h=await hero.boundingBox(),p=await plans.boundingBox();
          assert.ok(h&&p&&h.y<p.y,"hero must precede plans");
        }
        record.geometry=await page.evaluate(()=>({viewport:innerWidth,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth}));
        record.plansY=(await plans.boundingBox())?.y;
        await page.screenshot({path:out+"/"+name+"-"+width+"-viewport.png",animations:"disabled"});
        // Reveal scroll-triggered sections before the full-page evidence capture.
        await page.evaluate(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}window.scrollTo(0,0);});
        await page.waitForTimeout(350);
        await page.screenshot({path:out+"/"+name+"-"+width+"-full.png",fullPage:true,animations:"disabled"});
        assert.ok(record.geometry.documentWidth<=width+2,"horizontal overflow: "+JSON.stringify(record.geometry));
        if(["lexington","tallahassee","plans"].includes(name)){
          const button=page.locator('[data-testid^="plan-card-order-button-"]').first();
          await button.click({timeout:10000});
          const modal=page.getByTestId("order-form-modal");
          await modal.waitFor({state:"visible"});
          for(const id of ["order-form-first-name","order-form-address","order-form-zip","order-form-submit-button"]) await modal.getByTestId(id).waitFor({state:"attached"});
          record.orderModal="opened; required inputs present; no submission";
          await page.screenshot({path:out+"/"+name+"-"+width+"-order-modal.png",animations:"disabled"});
          await page.keyboard.press("Escape");
          await modal.waitFor({state:"hidden"});
        }
        if(width===390 && name==="lexington"){
          await page.getByTestId("city-direct-order-button").click();
          await page.getByTestId("order-form-modal").waitFor({state:"visible"});
          await page.keyboard.press("Escape");
          await page.getByTestId("order-form-modal").waitFor({state:"hidden"});
          record.directOrder="opened existing modal; no submission";
        }
        if(width===390 && name==="texas"){
          await page.getByTestId("market-finder-query").fill("Bryan");
          const result=page.getByTestId("market-finder-result").first();
          await result.waitFor({state:"visible"});
          assert.equal(await result.getAttribute("href"),"/city/bryan");
          assert.ok(await page.getByTestId("state-city-list").count());
          record.marketFinder="correct canonical link; original list retained";
        }
        assert.equal(record.errors.length,0,record.errors.join("\n"));
        record.status="pass";
      } catch(e){
        record.status="fail";record.failure=String(e);
        failures.push(path+" @ "+width+": "+e);
        await page.screenshot({path:out+"/"+name+"-"+width+"-failure.png",animations:"disabled"}).catch(()=>{});
      } finally {report.push(record);await page.close();}
    }
    await context.close();
  }
} finally {
  await browser.close();
  await fs.writeFile(out+"/browser-report.json",JSON.stringify({report,failures},null,2));
}
console.log(JSON.stringify({checks:report.length,passed:report.filter(x=>x.status==="pass").length,failures},null,2));
assert.equal(failures.length,0,failures.join("\n"));
