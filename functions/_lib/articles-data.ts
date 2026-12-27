import type { LabArticle } from "./articles-types.ts";

/**
 * Editorial articles published under `/phrases/en-ja/articles/*` (LEXA English Lab).
 * Wave 1D populates the initial 5 verified flagship articles.
 */
export const LAB_ARTICLES_EN_JA: LabArticle[] = [];

export function getArticleBySlug(slug: string): LabArticle | undefined {
  return LAB_ARTICLES_EN_JA.find((a) => a.slug === slug);
}

export function getArticlesForPhrase(phraseSlug: string): LabArticle[] {
  return LAB_ARTICLES_EN_JA.filter((a) => a.relatedPhraseSlugs.includes(phraseSlug));
}

export function getArticlesForTopic(topicSlug: string): LabArticle[] {
  return LAB_ARTICLES_EN_JA.filter((a) => a.relatedTopicSlugs?.includes(topicSlug));
}
