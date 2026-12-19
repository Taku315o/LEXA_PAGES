import test from "node:test";
import assert from "node:assert/strict";
import { collect, eligible } from "./catalog.mjs";
const deck = {deck_id:"d",author:{id:"b5616fcb-c9b3-444c-b7f0-291974369499"},languages:{learning:"en",native:"ja",prompt:"en",answer:"ja"}};
const scene = {source:"youtube",video_id:"abcdefghijk",start_ms:2500,end_ms:4501};
const card = {prompt:"Go Out",answer:"外出する",scenes:[scene]};
test("only verified official English decks with matching card directions",()=>{
  assert.ok(eligible(deck));
  assert.ok(!eligible({...deck,author:{id:"another"}}));
  for(const key of Object.keys(deck.languages)) assert.ok(!eligible({...deck,languages:{...deck.languages,[key]:"ko"}}));
});
test("deduplicate expressions and reject invalid scenes without publishing captions",()=>{
  const rows=collect([{preview:deck,cards:[card,{...card,prompt:" go  OUT "}]}],[]);
  assert.equal(rows.length,1);
  assert.deepEqual([rows[0].start,rows[0].end],[2,5]);
  assert.equal(collect([{preview:deck,cards:[card]}],["go out"]).length,0);
  for(const bad of [{video_id:"invalid"},{start_ms:-1},{end_ms:30},{source:"url"}])
    assert.equal(collect([{preview:deck,cards:[{...card,scenes:[{...scene,...bad}]}]}],[]).length,0);
});

test("publication requires an editorial match with a stable source, slug and quiz", async()=>{
  const {compile} = await import("./compile.mjs");
  const rows=collect([{preview:deck,cards:[card]}],[]);
  const edit={source:["d",2,5,"外出する"],term:"go out",group:2,video:"abcdefghijk",en:"Let's go out.",ja:"外出しよう。",note:"誘いに使います。",wrong:"帰る"};
  assert.equal(compile(rows,[],[]).length,0);
  assert.equal(compile(rows,[edit],[])[0].slug,"go-out");
  assert.throws(()=>compile(rows,[edit],["go-out"]));
  assert.throws(()=>compile([{...rows[0],end:8}],[edit],[]));
  assert.throws(()=>compile(rows,[{...edit,video:"changed"}],[]));
  assert.throws(()=>compile(rows,[{...edit,wrong:"外出する"}],[]));
});
