import { fetchAllPublicDecks, fetchPublicDeck } from "../functions/_lib/shared-decks.ts";
import { lessons } from "../functions/_lib/lessons.ts";
import { pathToFileURL } from "node:url";

export function eligible(deck) {
  const {learning,native,prompt,answer} = deck.languages;
  return deck.author.id==="b5616fcb-c9b3-444c-b7f0-291974369499" &&
    learning==="en" && native==="ja" && prompt==="en" && answer==="ja";
}

const normalize = s => s.normalize("NFKC").trim().toLowerCase().replaceAll("’","'").replace(/\s+/g," ");

export function collect(payloads, excluded) {
  const seen = new Set(excluded.map(normalize));
  const rows=[];
  for(const {preview,cards} of payloads) {
    if(!eligible(preview))continue;
    for(const card of cards){
      const term=normalize(card.prompt);
      if(!term || !card.answer.trim() || seen.has(term))continue;
      const scene=card.scenes?.find(s=>s.source==="youtube" && /^[\w-]{11}$/.test(s.video_id) &&
        Number.isSafeInteger(s.start_ms) && Number.isSafeInteger(s.end_ms) && s.start_ms>=0 &&
        s.end_ms-s.start_ms>=500 && s.end_ms-s.start_ms<=30000);
      if(!scene)continue;
      seen.add(term);
      rows.push({term,meaning:card.answer,deck:preview.deck_id,video:scene.video_id,
        start:Math.floor(scene.start_ms/1000),end:Math.ceil(scene.end_ms/1000)});
    }
  }
  return rows.sort((a,b)=>a.term.localeCompare(b.term,"en"));
}

export async function catalog(){
  const decks=(await fetchAllPublicDecks()).filter(eligible);
  if(!decks.length) throw Error("Missing official decks");
  const payloads=[];
  for(const deck of decks){
    const payload=await fetchPublicDeck(deck.deck_id);
    if(!payload?.isFullManifest || payload.preview.deck_id!==deck.deck_id || !eligible(payload.preview) ||
       payload.cards.length!==payload.preview.card_count) throw Error("Incomplete deck "+deck.deck_id);
    payloads.push(payload);
  }
  const cards=payloads.flatMap(p=>p.cards);
  const rows=collect(payloads,lessons.filter(l=>l.kind==="phrase").map(l=>l.title));
  console.error({decks:decks.length,cards:cards.length,withScenes:cards.filter(c=>c.scenes?.length).length,candidates:rows.length});
  return rows;
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  console.log(JSON.stringify(await catalog(),null,2));
}
