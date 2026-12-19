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
  assert.equal(new Set(paths).size,lessons.length+1);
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
    const group=lessons.filter(l=>l.group===i && !l.deck);
    assert.deepEqual(["phrase","compare","video","topic","guide"].map(k=>group.filter(l=>l.kind===k).length),[6,2,2,1,2]);
    for(const l of group){
      if(l.kind==="video") assert.match(l.video!,/^[\w-]{11}$/);
      if(l.kind==="phrase") assert.equal(new Set([l.meaning,...l.wrong!]).size,3);
    }
  }
});

test("every lesson supports speaking, practice, bookmarks and app handoff", async () => {
  for (const lesson of lessons) {
    const html = await (await page("/learn/" + lesson.slug)).text();
    for(const token of ["data-say","id=\"check\"","id=\"bookmark\"","lexa://d/","/learn-store.svg"]) assert.ok(html.includes(token),lesson.slug+" "+token);
    if (lesson.kind==="phrase") assert.ok(html.includes('id="export"'));
  }
});
test("lesson events reject unknown paths, events and third-party requests", async () => {
  const {onRequestPost} = await import("../events/learn/[event]/[slug].ts");
  for(const [event,slug,origin,status] of [
    ["lesson_viewed","come-on","https://lexa-learn.com",204],
    ["lesson_viewed","private","https://lexa-learn.com",400],
    ["name","come-on","https://lexa-learn.com",400],
    ["lesson_viewed","come-on","https://other.example",400]
  ] as const) {
    const request = new Request("https://lexa-learn.com/events/learn/"+event+"/"+slug,{method:"POST",headers:{origin}});
    assert.equal((await onRequestPost({request,params:{event,slug},env:{},waitUntil(){},async next(){throw Error()}})).status,status);
  }
});

test("five practical guides and twenty reviewed scene drills",async()=>{
  assert.equal(lessons.filter(l=>l.steps).length,5);
  assert.ok(lessons.filter(l=>l.deck && l.video).length>=20);
  for(const lesson of lessons.filter(l=>l.steps || l.deck)){
    const html=await (await page("/learn/"+lesson.slug)).text();
    if(lesson.steps) assert.ok(html.includes("<ol>"));
    if(lesson.deck) assert.ok(html.includes("lexa://d/"+lesson.deck));
  }
});

test("search covers every lesson and the CSV guide includes an example file",async()=>{
  const html=await (await page("/learn")).text();
  assert.ok(html.includes('id="lesson-search"'));
  assert.equal(html.match(/data-keywords=/g)?.length,lessons.length);
  assert.ok((await (await page("/learn/csv-flashcards-iphone")).text()).includes("lexa-example.csv"));
});
