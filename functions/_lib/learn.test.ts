import test from "node:test";
import assert from "node:assert/strict";
import { lessons } from "./lessons.ts";
import { onRequestGet } from "../learn/[[path]].ts";
import { buildSitemapXml } from "../sitemap.xml.ts";

async function page(path: string) {
  return onRequestGet({request:new Request("https://lexa-learn.com"+path), params:{}, env:{}, waitUntil(){}, async next(){throw Error()}});
}
test("the hub links every unique lesson and diagnostic with a canonical sitemap URL", async () => {
  const hub = await (await page("/learn")).text();
  const xml = buildSitemapXml([]);
  const paths = [...lessons.map(l => "/learn/"+l.slug), "/learn/test"];
  assert.equal(new Set(paths).size,61);
  for(const path of paths){
    assert.ok(hub.includes('href="'+path+'"'),path);
    assert.ok(xml.includes("<loc>https://lexa-learn.com"+path+"</loc>"));
    const res=await page(path);
    assert.equal(res.status,200);
    const html=await res.text();
    assert.ok(html.includes('rel="canonical" href="https://lexa-learn.com'+path+'"'));
    assert.equal(html.match(/<h1/g)?.length,1);
    assert.ok(!html.includes("undefined"));
    for(const link of html.matchAll(/href="(\/learn\/[\w-]+)"/g)) assert.ok(paths.includes(link[1]),link[1]);
  }
  assert.equal((await page("/learn/no-such-lesson")).status,404);
});
test("five complete study paths",()=>{
  for(let i=0;i<5;i++) {
    const group=lessons.filter(l=>l.group===i);
    assert.deepEqual(["phrase","compare","video","topic","guide"].map(k=>group.filter(l=>l.kind===k).length),[6,2,2,1,1]);
    for(const l of group){
      if(l.kind==="video") assert.match(l.video!,/^[\w-]{11}$/);
      if(l.kind==="phrase") assert.equal(new Set([l.meaning,...l.wrong!]).size,3);
    }
  }
});
