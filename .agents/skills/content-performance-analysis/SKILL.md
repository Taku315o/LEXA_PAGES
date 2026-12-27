---
name: content-performance-analysis
description: Join Google Search Console exports, EU PostHog web_* events, and App Store Connect campaign installs (ct=seo_*) to guide article refreshes and Wave 2+ topic expansion.
---

# Content Performance Analysis

Use this skill during monthly reviews and Wave 2+ prioritization.

## Data Sources & Isolation Rules
1. **Google Search Console (`--gsc-dir <csv-dir>`)**:
   ```bash
   rtk proxy node scripts/audit-seo-health.mjs --gsc-dir ./path/to/gsc-exports
   ```
   Focus on:
   - Unindexed vs. indexed URLs (especially `/phrases/en-ja/*` and `/phrases/en-ja/articles/*`)
   - Striking-distance queries (average position 11–30 with >= 10 impressions) → prioritize content expansion & internal links
   - High-impression, low-CTR pages (impressions >= 50, CTR < 2.5%) → revise `<title>`, `description`, and `leadAnswer`
2. **PostHog EU (`build_channel = 'web_prod'`)**:
   - Filter exclusively on `web_*` events (`web_article_viewed`, `web_article_video_played`, `web_article_phrase_saved`, `web_article_quiz_started`, `web_article_quiz_completed`, `web_article_deck_opened`, `web_store_clicked`).
   - Do **not** mix `web_*` events into iOS `build_channel = 'app_store'` retention cohorts.
3. **App Store Connect Campaigns (`ct=seo_*`)**:
   - Check 4-week rolling windows (`seo_humor`, `seo_spoken`, `seo_pragmatics`, `seo_wordform`, `seo_culture`, `seo_everyday`, `seo_tech`, `seo_lab_hub`).
   - Remember Apple's privacy minimum (~5 first-time installs per campaign token) before interpreting small rows.

## Decision Loop
- Compare **store-click rate** and **phrase-save rate** across categories — never optimize solely for raw pageviews.
- Double down on categories delivering both organic impressions and high save/quiz-completion/store-click rates.
- Feed validated gaps back into `seo-topic-research`.
