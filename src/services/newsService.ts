/// <reference types="vite/client" />

import { NewsArticle, NewsCategory, NewsSource } from '../types';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const NEWS_API_BASE = 'https://newsapi.org/v2';

interface NewsAPIArticle {
  source: {
    id: string | null;
    name: string;
  };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

interface NewsAPIResponse {
  status: string;
  totalResults: number;
  articles: NewsAPIArticle[];
}

const categoryMap: Record<NewsCategory, string> = {
  politics: 'politics',
  technology: 'technology',
  business: 'business',
  science: 'science',
  health: 'health',
  environment: 'science',
  world: 'general',
  national: 'general',
};

const sourceCredibility: Record<string, 'high' | 'medium' | 'low'> = {
  'Reuters': 'high',
  'Associated Press': 'high',
  'BBC News': 'high',
  'The New York Times': 'high',
  'The Wall Street Journal': 'high',
  'The Guardian': 'high',
  'NPR': 'high',
  'CNN': 'high',
  'Financial Times': 'high',
  'Bloomberg': 'high',
  'Al Jazeera': 'high',
  'The Washington Post': 'high',
  'ABC News': 'medium',
  'CBS News': 'medium',
  'NBC News': 'medium',
  'USA Today': 'medium',
  'Forbes': 'medium',
  'CNBC': 'medium',
  'TechCrunch': 'medium',
  'Wired': 'medium',
  'The Verge': 'medium',
};

function getCredibilityScore(sourceName: string): 'high' | 'medium' | 'low' {
  return sourceCredibility[sourceName] || 'medium';
}

function extractDomain(url: string): string {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return 'unknown';
  }
}

function transformArticle(apiArticle: NewsAPIArticle, category?: NewsCategory): NewsArticle {
  const source: NewsSource = {
    id: apiArticle.source.id || apiArticle.source.name.toLowerCase().replace(/\s+/g, '-'),
    name: apiArticle.source.name,
    domain: extractDomain(apiArticle.url),
    credibilityScore: getCredibilityScore(apiArticle.source.name),
  };

  return {
    id: btoa(apiArticle.url).replace(/[^a-zA-Z0-9]/g, '').substring(0, 16),
    title: apiArticle.title,
    source,
    url: apiArticle.url,
    publishedAt: new Date(apiArticle.publishedAt),
    category: category || 'world',
    imageUrl: apiArticle.urlToImage || undefined,
    excerpt: apiArticle.description || undefined,
  };
}

export async function fetchTopHeadlines(
  category?: NewsCategory,
  pageSize: number = 20
): Promise<NewsArticle[]> {
  if (!NEWS_API_KEY) {
    throw new Error('News API key not configured');
  }

  const params = new URLSearchParams({
    apiKey: NEWS_API_KEY,
    country: 'us',
    pageSize: pageSize.toString(),
  });

  if (category && category !== 'national' && category !== 'world') {
    params.append('category', categoryMap[category]);
  }

  const response = await fetch(`${NEWS_API_BASE}/top-headlines?${params}`);
  
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid API key');
    }
    if (response.status === 429) {
      throw new Error('Rate limit exceeded');
    }
    throw new Error('Failed to fetch news');
  }

  const data: NewsAPIResponse = await response.json();
  
  return data.articles
    .filter(article => article.title !== '[Removed]' && article.url)
    .map(article => transformArticle(article, category));
}

export async function searchNews(
  query: string,
  category?: NewsCategory,
  pageSize: number = 20
): Promise<NewsArticle[]> {
  if (!NEWS_API_KEY) {
    throw new Error('News API key not configured');
  }

  if (!query.trim()) {
    return [];
  }

  const params = new URLSearchParams({
    apiKey: NEWS_API_KEY,
    q: query,
    pageSize: pageSize.toString(),
    sortBy: 'publishedAt',
    language: 'en',
  });

  const response = await fetch(`${NEWS_API_BASE}/everything?${params}`);
  
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid API key');
    }
    if (response.status === 429) {
      throw new Error('Rate limit exceeded');
    }
    throw new Error('Failed to search news');
  }

  const data: NewsAPIResponse = await response.json();
  
  let articles = data.articles
    .filter(article => article.title !== '[Removed]' && article.url)
    .map(article => transformArticle(article, category));

  if (category) {
    articles = articles.map(article => ({ ...article, category }));
  }

  return articles;
}

export async function fetchLatestNews(pageSize: number = 30): Promise<NewsArticle[]> {
  if (!NEWS_API_KEY) {
    throw new Error('News API key not configured');
  }

  const params = new URLSearchParams({
    apiKey: NEWS_API_KEY,
    q: 'news',
    pageSize: pageSize.toString(),
    sortBy: 'publishedAt',
    language: 'en',
  });

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  params.append('from', yesterday.toISOString());

  const response = await fetch(`${NEWS_API_BASE}/everything?${params}`);
  
  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Invalid API key');
    }
    if (response.status === 429) {
      throw new Error('Rate limit exceeded');
    }
    throw new Error('Failed to fetch news');
  }

  const data: NewsAPIResponse = await response.json();
  
  return data.articles
    .filter(article => article.title !== '[Removed]' && article.url)
    .map(article => transformArticle(article));
}

export async function fetchNewsByCategory(
  categories: NewsCategory[]
): Promise<Record<NewsCategory, NewsArticle[]>> {
  const results: Record<string, NewsArticle[]> = {};

  await Promise.all(
    categories.map(async (category) => {
      try {
        const articles = await fetchTopHeadlines(category, 6);
        results[category] = articles;
      } catch (error) {
        console.error(`Failed to fetch ${category}:`, error);
        results[category] = [];
      }
    })
  );

  return results as Record<NewsCategory, NewsArticle[]>;
}
