// Read only published revisions. App catalog paths use native-learning order.
import { writeFileSync } from "node:fs";
import { BLOCKED_PHRASE_EMBEDS } from "./phrase-embed-exclusions.mjs";

async function read(path) {
  const response = await fetch("https://content.lexa-learn.com/" + path, {signal: AbortSignal.timeout(15000)});
  if (!response.ok) throw Error(path + ": " + response.status);
  return response.json();
}
// Unavailable in the Japanese embed preview or explicitly rejected by oEmbed.
const unavailable = new Set(["FCuQnzKKQSA", "H-j7qToB7qA", "DGTaUJAWaEY"]);
// Confirmed YouTube 101/150 in a real embedded player (oEmbed alone passed).
const restricted = new Set([
  "0Yk6EGunYqY", "aplgQ6OIyPw", "xQ1o6BLHrdQ", "_xwbKI5Vvdw", "IW2z-GhLp9c", "yp48OIExOiQ", "zg9oSeHdOIM", "7VCknwYMZJA",
]);
// Prefer the same sense when a second approved example exists.
const alternateClips = new Map([
  ["ru.x.ee56d8f1f1.1", ["ru-4NZbfC1QODE-01", "ru.x.d1462a8475.1"]],
  ["ru.x.f9ad913076.2", ["ru-4NZbfC1QODE-01", "ru.x.f9ad913076.3"]],
  ["es.x.c170b1c601.1", ["es-dv9JmuyRxls-01"]],
  ["es.x.2035a5b929.1", ["es-006fOeZ989U-01", "es.x.ee6df2e538.1"]],
  ["ko.x.aa690849a9.1", ["ko-nR0R6ESvZAg-01"]],
  ["ko.x.6a3f7c07b6.1", ["ko-kMTy785Z1Ks-06"]],
  ["ko.x.98fbdc860d.1", ["ko-6AlAUXsOLK0-01", "ko.x.98fbdc860d.2"]],
  ["ko.x.babc611f59.1", ["ko-JgykjpU0vNw-02", "ko.x.bd0f2ccf90.1"]],
  ["ko.x.5bf1ccbfa5.1", ["ko-4RAPMBWtjYU-02", "ko.x.2601a9922b.1"]],
  ["ko.x.72b0c07098.1", ["ko-x-GO0jmUSd4-01", "ko.x.6a3ebe4ec9.1"]],
  ["ko.x.6a46f7d9b3.1", ["ko-VR4cDc1HrFo-02", "ko.x.009b9b7956.1"]],
  ["ko.x.e62a078541.1", ["ko-dN0CRvDy41s-10", "ko.x.a9a279e158.3"]],
]);
const audioOnly = [];
const dictionaries = {};
for (const pair of ["ko-ja", "ja-en", "de-ja", "ru-ja", "es-ja"]) {
  const [learning, native] = pair.split("-");
  const matches = c => c.learningLanguage === learning && c.nativeLanguage === native;
  const { entries } = await read(`video/v1/${native}-${learning}/catalog.json`);
  // Favor short initial seeks on mobile connections.
  const candidates = entries.filter(c => matches(c) && !unavailable.has(c.videoId) && !BLOCKED_PHRASE_EMBEDS.has(c.videoId))
    .sort((a,b) => a.start - b.start);
  const rows = new Map();
  for (let i = 0; i < candidates.length && rows.size < 60; i += 4) {
    const batch = candidates.slice(i, i + 4);
    const clips = await Promise.all(batch.map(c => read(c.contentUrl)));
    for (const [j, clip] of clips.entries()) {
      const {id,videoId,orientation,source,lines} = clip;
      if (!matches(clip) || id !== batch[j].id || videoId !== batch[j].videoId ||
          clip.distribution !== "published" || !/^[\w-]{11}$/.test(videoId)) continue;
      let added = 0;
      for (const line of lines) {
        if (!line.tr || !line.text || line.s < 0 || !(line.e - line.s >= 1) || line.e > clip.sourceDurationSeconds) continue;
        const x = line.expressions?.find(e => e.advice === "natural" && e.usage && e.g && e.form &&
          e.expressionId?.startsWith(learning + ".x.") && /^[\w.-]+$/.test(e.expressionId) &&
          !rows.has(e.form.toLowerCase()) && line.text.includes(e.text));
        if (!x) continue;
        rows.set(x.form.toLowerCase(), {
          slug:x.expressionId, term:x.form, meaning:x.g, usage:x.usage, focus:x.text,
          clipId:id, revision:batch[j].rev, videoId, orientation, channel:source.channel,
          text:line.text, translation:line.tr, start:line.s, end:line.e,
        });
        if (++added === 2 || rows.size >= 60) break;
      }
      if (rows.size >= 60) break;
    }
  }
  // Keep the original vocabulary stable, even when a replacement appears earlier in the catalog.
  for (const [key, item] of [...rows]) {
    if (!restricted.has(item.videoId)) continue;
    const replacement = alternateClips.get(item.slug);
    if (!replacement) throw Error("Review blocked scene: " + item.slug);
    const [clipId, slug = item.slug] = replacement;
    const e = candidates.find(c => c.id === clipId);
    if (!e || restricted.has(e.videoId)) throw Error(clipId);
    const clip = await read(e.contentUrl);
    if (!matches(clip) || clip.id !== e.id || clip.distribution !== "published" || clip.videoId !== e.videoId) throw Error(clipId);
    const line = clip.lines.find(l => l.tr && l.s >= 0 && l.e-l.s >= 1 && l.e <= clip.sourceDurationSeconds &&
      l.expressions?.some(x => x.expressionId === slug && x.advice === "natural" && x.usage && l.text.includes(x.text)));
    if (!line) throw Error(slug);
    const x = line.expressions.find(x => x.expressionId === slug);
    if (slug !== item.slug) audioOnly.push({...item, pair});
    rows.delete(key);
    if (rows.has(x.form.toLowerCase())) throw Error("Duplicate replacement " + slug);
    rows.set(x.form.toLowerCase(), {
      slug, term:x.form, meaning:x.g, usage:x.usage, focus:x.text,
      clipId, revision:e.rev, videoId:clip.videoId, orientation:clip.orientation, channel:clip.source.channel,
      text:line.text, translation:line.tr, start:line.s, end:line.e,
    });
  }
  console.log(pair, entries.length, rows.size);
  dictionaries[pair] = [...rows.values()].sort((a,b) => a.start - b.start);
  if (rows.size < 30 || new Set([...rows.values()].map(x => x.slug)).size !== rows.size) throw Error(pair);
}
writeFileSync(new URL("../functions/_lib/dictionaries-generated.ts", import.meta.url),
  "// Generated by scripts/build-language-dictionaries.mjs\nexport const dictionaries = " + JSON.stringify(dictionaries, null, 2) + ";\nexport const audioOnly = " + JSON.stringify(audioOnly, null, 2) + ";\n");
