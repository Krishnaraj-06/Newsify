import { useState, useEffect, useCallback } from 'react';
import Layout from '../components/Layout/Layout';
import NewsCard from '../components/NewsCard';
import LoadingCard from '../components/LoadingCard';
import ErrorState from '../components/ErrorState';
import { searchNews } from '../services/newsService';
import { NewsArticle, NewsCategory } from '../types';

export default function Search() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'all'>('all');
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const categories: NewsCategory[] = [
    'politics',
    'technology',
    'business',
    'science',
    'health',
    'environment',
    'world',
    'national',
  ];

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = useCallback(async () => {
    if (!debouncedQuery.trim()) {
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setHasSearched(true);

      const results = await searchNews(
        debouncedQuery,
        selectedCategory === 'all' ? undefined : selectedCategory,
        30
      );
      setArticles(results);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search news');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, selectedCategory]);

  // Perform search when debounced query changes
  useEffect(() => {
    if (debouncedQuery.trim()) {
      performSearch();
    }
  }, [debouncedQuery, performSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setDebouncedQuery(query);
    }
  };

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
    setArticles([]);
    setHasSearched(false);
    setError(null);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="font-serif text-4xl font-bold mb-4">Search</h1>
          <p className="text-gray-400 text-lg">
            Find and analyze news stories across all sources
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search headlines, topics, sources..."
                className="w-full px-4 py-3 bg-newsify-dark border border-newsify-border focus:border-newsify-violet focus:outline-none text-white placeholder-gray-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-12 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                  aria-label="Clear search"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
              <svg
                className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button
              type="submit"
              disabled={!query.trim() || loading}
              className="px-8 py-3 bg-newsify-violet hover:bg-newsify-purple disabled:bg-gray-700 disabled:cursor-not-allowed transition-colors text-white font-medium"
            >
              Search
            </button>
          </div>
        </form>

        {/* Category Filter */}
        <div className="mb-8">
          <label className="block text-sm font-medium mb-3">Filter by Category</label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-newsify-violet text-white'
                  : 'bg-newsify-dark text-gray-400 hover:text-white border border-newsify-border'
              }`}
            >
              All
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-sm font-medium capitalize transition-colors ${
                  selectedCategory === category
                    ? 'bg-newsify-violet text-white'
                    : 'bg-newsify-dark text-gray-400 hover:text-white border border-newsify-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <LoadingCard key={i} />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <ErrorState message={error} onRetry={performSearch} />
        )}

        {/* Results */}
        {!loading && !error && hasSearched && (
          <>
            <div className="mb-6">
              <p className="text-sm text-gray-400">
                {articles.length} {articles.length === 1 ? 'result' : 'results'} for "{debouncedQuery}"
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
                <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <p className="text-gray-400 mb-2">No results found</p>
                <p className="text-sm text-gray-500">Try adjusting your search terms or filters</p>
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!loading && !error && !hasSearched && (
          <div className="text-center py-16 border border-newsify-border bg-newsify-dark">
            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p className="text-gray-400">Enter a search query to find articles</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
