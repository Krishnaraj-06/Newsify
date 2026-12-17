import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import NewsCard from '../components/NewsCard';
import LoadingCard from '../components/LoadingCard';
import ErrorState from '../components/ErrorState';
import { fetchTopHeadlines, fetchLatestNews } from '../services/newsService';
import { getAnalysisHistory, getSavedStories } from '../services/storageService';
import { NewsArticle, NewsCategory, AnalysisHistoryItem, SavedStory } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';

const categories: NewsCategory[] = [
  'technology',
  'business',
  'science',
  'health',
  'politics',
  'environment',
];

export default function Discover() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'all'>('all');
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [latestNews, setLatestNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [recentAnalysis, setRecentAnalysis] = useState<AnalysisHistoryItem[]>([]);
  const [savedStories, setSavedStories] = useState<SavedStory[]>([]);

  const loadNews = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      if (selectedCategory === 'all') {
        const [headlines, latest] = await Promise.all([
          fetchTopHeadlines(undefined, 9),
          fetchLatestNews(6)
        ]);
        setArticles(headlines);
        setLatestNews(latest);
      } else {
        const categoryNews = await fetchTopHeadlines(selectedCategory, 12);
        setArticles(categoryNews);
        setLatestNews([]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load news');
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  useEffect(() => {
    // Load recent analysis and saved stories from storage
    setRecentAnalysis(getAnalysisHistory().slice(0, 3));
    setSavedStories(getSavedStories().slice(0, 3));
  }, []);

  const topStories = articles.slice(0, 3);
  const remainingStories = articles.slice(3);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-bold mb-2">Discover</h1>
          <p className="text-gray-400">
            Current news with AI-powered intelligence
          </p>
        </div>

        {/* Category Filter */}
        <div className="mb-8 border-b border-newsify-border">
          <nav className="flex space-x-8 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`text-sm font-medium whitespace-nowrap pb-3 border-b-2 transition-colors ${
                selectedCategory === 'all'
                  ? 'border-newsify-violet text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Top Stories
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`text-sm font-medium capitalize whitespace-nowrap pb-3 border-b-2 transition-colors ${
                  selectedCategory === category
                    ? 'border-newsify-violet text-white'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </nav>
        </div>

        {error ? (
          <ErrorState message={error} onRetry={loadNews} />
        ) : loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <LoadingCard key={i} />
            ))}
          </div>
        ) : (
          <>
            {selectedCategory === 'all' ? (
              <>
                {/* Top Stories - Premium Layout */}
                {topStories.length > 0 && (
                  <section className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-serif text-2xl font-bold">Top Stories</h2>
                      <span className="text-xs text-gray-500 uppercase tracking-wider">
                        Updated {formatDistanceToNow(new Date())}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Featured Story */}
                      <div className="lg:row-span-2">
                        {topStories[0] && (
                          <Link
                            to={`/article/${topStories[0].id}`}
                            className="block border border-newsify-border hover:border-newsify-violet transition-colors bg-newsify-dark h-full"
                          >
                            {topStories[0].imageUrl && (
                              <div className="aspect-video bg-newsify-black overflow-hidden">
                                <img 
                                  src={topStories[0].imageUrl} 
                                  alt="" 
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                  }}
                                />
                              </div>
                            )}
                            <div className="p-6">
                              <div className="flex items-center space-x-2 mb-3">
                                <span className="text-xs font-medium text-newsify-violet uppercase tracking-wider">
                                  {topStories[0].category}
                                </span>
                                <span className="text-xs text-gray-500">•</span>
                                <span className="text-xs text-gray-500">
                                  {formatDistanceToNow(topStories[0].publishedAt)}
                                </span>
                              </div>
                              <h3 className="font-serif text-2xl font-bold mb-3 leading-tight">
                                {topStories[0].title}
                              </h3>
                              {topStories[0].excerpt && (
                                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                                  {topStories[0].excerpt}
                                </p>
                              )}
                              <div className="flex items-center space-x-2 text-sm">
                                <span className="font-medium">{topStories[0].source.name}</span>
                                <span className={`text-xs px-2 py-0.5 rounded ${
                                  topStories[0].source.credibilityScore === 'high'
                                    ? 'bg-green-900/30 text-green-400'
                                    : 'bg-yellow-900/30 text-yellow-400'
                                }`}>
                                  {topStories[0].source.credibilityScore}
                                </span>
                              </div>
                            </div>
                          </Link>
                        )}
                      </div>

                      {/* Secondary Stories */}
                      <div className="space-y-6">
                        {topStories.slice(1, 3).map(article => (
                          <Link
                            key={article.id}
                            to={`/article/${article.id}`}
                            className="block border border-newsify-border hover:border-newsify-violet transition-colors bg-newsify-dark p-6"
                          >
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-xs font-medium text-newsify-violet uppercase tracking-wider">
                                {article.category}
                              </span>
                              <span className="text-xs text-gray-500">•</span>
                              <span className="text-xs text-gray-500">
                                {formatDistanceToNow(article.publishedAt)}
                              </span>
                            </div>
                            <h3 className="font-serif text-xl font-bold mb-2 leading-tight">
                              {article.title}
                            </h3>
                            <div className="flex items-center space-x-2 text-sm">
                              <span className="text-gray-400">{article.source.name}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </section>
                )}

                {/* Latest News */}
                {latestNews.length > 0 && (
                  <section className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-serif text-2xl font-bold">Latest</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {latestNews.map(article => (
                        <NewsCard key={article.id} article={article} />
                      ))}
                    </div>
                  </section>
                )}

                {/* More Stories */}
                {remainingStories.length > 0 && (
                  <section className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="font-serif text-2xl font-bold">More Stories</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {remainingStories.map(article => (
                        <NewsCard key={article.id} article={article} />
                      ))}
                    </div>
                  </section>
                )}

                {/* Quick Access - Recent Analysis & Saved */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Recently Analyzed */}
                  {recentAnalysis.length > 0 && (
                    <section>
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-serif text-xl font-bold">Recently Analyzed</h2>
                        <Link to="/history" className="text-sm text-newsify-violet hover:text-newsify-purple">
                          View all →
                        </Link>
                      </div>
                      <div className="space-y-3">
                        {recentAnalysis.map(item => (
                          <Link
                            key={item.id}
                            to={`/article/${item.article.id}`}
                            className="block border border-newsify-border hover:border-newsify-violet transition-colors bg-newsify-dark p-4"
                          >
                            <h3 className="font-medium mb-1 text-sm line-clamp-2">{item.article.title}</h3>
                            <p className="text-xs text-gray-500">
                              {item.article.source.name} • {formatDistanceToNow(item.analyzedAt)}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Saved Stories */}
                  {savedStories.length > 0 && (
                    <section>
                      <div className="flex items-center justify-between mb-4">
                        <h2 className="font-serif text-xl font-bold">Saved Stories</h2>
                        <Link to="/saved" className="text-sm text-newsify-violet hover:text-newsify-purple">
                          View all →
                        </Link>
                      </div>
                      <div className="space-y-3">
                        {savedStories.map(saved => (
                          <Link
                            key={saved.id}
                            to={`/article/${saved.article.id}`}
                            className="block border border-newsify-border hover:border-newsify-violet transition-colors bg-newsify-dark p-4"
                          >
                            <h3 className="font-medium mb-1 text-sm line-clamp-2">{saved.article.title}</h3>
                            <p className="text-xs text-gray-500">
                              {saved.article.source.name} • Saved {formatDistanceToNow(saved.savedAt)}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </>
            ) : (
              /* Category View */
              <section>
                <div className="mb-6">
                  <h2 className="font-serif text-2xl font-bold capitalize mb-2">{selectedCategory}</h2>
                  <p className="text-gray-400 text-sm">
                    {articles.length} {articles.length === 1 ? 'story' : 'stories'}
                  </p>
                </div>
                
                {articles.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map(article => (
                      <NewsCard key={article.id} article={article} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 border border-newsify-border bg-newsify-dark">
                    <p className="text-gray-400">No articles found in this category</p>
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
