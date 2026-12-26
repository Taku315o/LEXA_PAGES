---
name: article-writing
description: Author structured LEXA English Lab articles across all 7 article types with 6-axis usage profiles, direct lead answers, sense-aligned video clips, and explicit crafted-dialogue separation.
---

# Article Writing (LEXA English Lab)

Use this skill when adding or revising entries in `functions/_lib/articles-data.ts`.

## 1. Choose the Right `LabArticleType`
Never force every topic into a single template. Select from:
- `expression`: Non-textbook grammar or colloquial patterns (`grammar_contrast` + `pattern_showcase`).
- `comparison`: Nuance distinctions across a shared scenario (`comparison_matrix` + `interactive_quiz`).
- `pragmatics`: Humor mechanisms, backchannels, distance management (`pattern_showcase` + `video_spotlight`).
- `culture`: Memes, internet language culture, regional norms (`prose` + `pattern_showcase`).
- `corpus_research`: Original LEXA video corpus findings (**requires** `corpus_methodology` + `data_breakdown`).
- `situational`: Real-life contexts such as share houses, workplaces, or travel.
- `interactive`: Tone/context judgment diagnosis (`interactive_quiz` as centerpiece + contrasting evidence).

## 2. Structural Requirements
- Write a crisp **`leadAnswer`** (40–260 chars) answering the reader's core query immediately at the top.
- Populate all 6 axes of **`UsageProfile`** on every featured item:
  - `register`: `formal` | `everyday` | `casual` | `slang_internet`
  - `medium`: `spoken` | `chat` | `social`
  - `tone`: `neutral` | `warm` | `humorous` | `ironic` | `sharp`
  - `community` (optional): region, generation, or domain
  - `goal`: `active_use` | `receptive_only`
  - `evidence`: `verified_video` | `corpus_analysis` | `lexicon_reference` | `crafted_dialogue`
- **Do not over-generalize internet slang** as "never spoken aloud"; specify exact register/medium/tone combinations.

## 3. Evidence Integrity
- Attach real `PhraseClipSample` clips **only** when the clip's `senseId` matches the explained usage.
- If no matching verified clip exists, omit `clip`, provide `craftedDialogue`, and tag `evidence` with `"crafted_dialogue"` (never `"verified_video"`).
- Cite primary/authoritative sources in `article.sources`.

## 4. Internal Linking & Conversion
- Map `category` cleanly (`humor` → `seo_humor`, `spoken_grammar` → `seo_spoken`, `pragmatics` → `seo_pragmatics`, `word_formation` → `seo_wordform`, `internet_culture` → `seo_culture`, `everyday_life` → `seo_everyday`, `tech_english` → `seo_tech`).
- Link at least 2 existing `relatedPhraseSlugs`, plus relevant `relatedTopicSlugs`, `relatedCompareSlugs`, `relatedArticleSlugs`, and a valid official `deckId`.
