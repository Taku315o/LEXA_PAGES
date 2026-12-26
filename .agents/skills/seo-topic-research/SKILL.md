---
name: seo-topic-research
description: Discover, score, deduplicate, and prioritize LEXA English Lab article topics using search demand, competitive gaps, corpus uniqueness, and conversion potential.
---

# SEO Topic Research

Use this skill before proposing or writing any new article under `/phrases/en-ja/articles/*`.

## 1. Deduplication First (Prevent Keyword Cannibalization)
1. Check existing phrase dictionary pages in `functions/_lib/corpus-generated.ts` (`WEB_CORPUS_EN_JA.phrases`), compare pages (`compares`), topic hubs (`topics`), and published articles (`functions/_lib/articles-data.ts`).
2. Group queries that share the same search intent onto **one** URL:
   - Merge `"It's giving 意味"`, `"It's giving スラング"`, `"It's giving 使い方"`, `"It's giving TikTok"` into one `expression` article.
   - Split into separate URLs only when learning goals genuinely diverge (`expression` vs. `comparison` vs. `pragmatics` vs. `corpus_research`).
3. Verify the proposed `primaryIntentQuery` is unique across `LAB_ARTICLES_EN_JA`.

## 2. 100-Point Scoring Rubric
Score every candidate topic before moving it to writing:
- **Search Demand (25 pts)**: Real Japanese-speaker query volume / Google Suggest / Search Console impressions.
- **Competitive Gap (20 pts)**: Where large dictionaries (`Cambridge`, `haradaeigo.com`, `ALC`, `DMM`) only give a literal translation without explaining pragmatic function, tone, or spoken context.
- **LEXA Uniqueness (25 pts)**: Availability of verified sense-matched video clips, original corpus statistics, or interactive tone judgment quizzes.
- **App Conversion Fit (20 pts)**: Natural handoff to Official Shared Decks or FSRS unlock-quiz review.
- **Longevity (10 pts)**: Whether the expression remains useful in 2+ years vs. short-lived meme.

## 3. Portfolio Balance (50 / 30 / 20)
Maintain a healthy mix across waves:
- **50% `evergreen_practical`**: Backchannels, polite refusals, discourse repairs, everyday actions, nuance comparisons.
- **30% `original_feature`**: Humor structure, pragmatic patterns, syntactic ellipsis, corpus research.
- **20% `cultural_trend`**: Internet English, RPG/narrative slang, productive word formation (`-maxxing`, `-core`, `-coded`).

## 4. Required Output Brief
Before handing off to `corpus-language-analysis` or `article-writing`, document:
- Target `slug`, `articleType`, `category`, `portfolioTier`, and `primaryIntentQuery`
- 100-point rubric breakdown
- Why a reader should visit LEXA instead of stopping at an AI Overview summary
- Target existing `/phrases/en-ja/*` and official deck links
