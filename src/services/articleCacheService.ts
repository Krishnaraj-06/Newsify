import { NewsArticle } from '../types';

const CACHE_KEY = 'newsify_article_cache';

export function cacheArticle(article: NewsArticle): void {
  try {
    const cache = getArticleCache();
    cache[article.id] = article;
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (error) {
    console.error('Failed to cache article:', error);
  }
}

export function getCachedArticle(id: string): NewsArticle | null {
  try {
    const cache = getArticleCache();
    return cache[id] || null;
  } catch (error) {
    console.error('Failed to get cached article:', error);
    return null;
  }
}

function getArticleCache(): Record<string, NewsArticle> {
  try {
    const data = sessionStorage.getItem(CACHE_KEY);
    if (!data) return {};
    
    const parsed = JSON.parse(data) as Record<string, NewsArticle & { publishedAt: string | Date }>;
    // Convert date strings back to Date objects
    Object.values(parsed).forEach((article) => {
      article.publishedAt = new Date(article.publishedAt);
    });
    return parsed;
  } catch (error) {
    return {};
  }
}
