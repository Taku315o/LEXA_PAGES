---
name: corpus-language-analysis
description: Query LEXA's read-only approved English video corpus to verify Sense IDs, extract real utterances, compute genre occurrence rates, and produce reproducible corpus_methodology disclosures.
---

# Corpus Language Analysis

Use this skill whenever selecting video evidence or authoring a `corpus_research` article.

## Hard Rules
1. **Read-only source**: Never modify files under `/Users/hizawatakuto/Documents/MyProject/LEXA/content/video`.
2. **Exclude stopped and kids clips**: Always subtract `publication/stops.json` (`stops[].clipId`) from `publication/automatic-inventory-production.json` (`catalogs[-1].entries`), skip clips with `madeForKids === true`, require an 11-character YouTube `videoId`, and restrict English analyses to `en-*` clips.
3. **Never publish unverified counts**: Every clip count, utterance count, and genre rate cited in an article must be produced directly by script output and recorded in the `corpus_methodology` block.
4. **Separate literal vs. discourse uses**: Inspect actual subtitle lines (`lines[].text`) and confirmed `expressionId` annotations (`en.x.*`). Do not conflate `"See what I mean?"` with the discourse marker `I mean` (`en.x.i_mean.1`).

## Standard Read-Only Verification Command
```bash
rtk proxy python3 -c '
import json, os, re
vdir = "/Users/hizawatakuto/Documents/MyProject/LEXA/content/video"
stops = {s["clipId"] for s in json.load(open(vdir + "/publication/stops.json")).get("stops", [])}
inv = json.load(open(vdir + "/publication/automatic-inventory-production.json"))
prod_ids = sorted({(e[0] if isinstance(e, list) else e.get("clipId")) for e in inv.get("catalogs", [{}])[-1].get("entries", []) if e} - stops)
print("non-stopped prod ids:", len(prod_ids))
'
```
Avoid backslash-escaped quotes inside Python f-strings under zsh.

## Mandatory Disclosure Fields (`corpus_methodology`)
- `corpusName`
- `evaluatedAt` (`YYYY-MM-DD`)
- `totalClips` and `totalLines`
- `matchedUtterances` and `matchedClips`
- `selectionMethod` (regex vs. confirmed `expressionId`)
- `limitations` (explicitly state that LEXA's corpus is curated YouTube/sitcom/interview/vlog clips, not a demographic random sample of all English speakers)
