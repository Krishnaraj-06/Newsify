import { Link } from 'react-router-dom';
import { NewsArticle } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';
import { cacheArticle } from '../services/articleCacheService';

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  const handleClick = () => {
    cacheArticle(article);
  };

  return (
    <Link
      to={`/article/${article.id}`}
      onClick={handleClick}
      className="block border border-newsify-border hover:border-newsify-violet transition-colors bg-newsify-dark p-6"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-medium text-newsify-violet uppercase tracking-wider">
          {article.category}
        </span>
        <span className="text-xs text-gray-500">
          {formatDistanceToNow(article.publishedAt)}
        </span>
      </div>

      <h3 className="font-serif text-xl font-bold mb-3 leading-tight">
        {article.title}
      </h3>

      {article.excerpt && (
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {article.excerpt}
        </p>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">{article.source.name}</span>
          <span className="text-xs text-gray-500">•</span>
          <span className={`text-xs px-2 py-0.5 rounded ${
            article.source.credibilityScore === 'high'
              ? 'bg-green-900/30 text-green-400'
              : article.source.credibilityScore === 'medium'
              ? 'bg-yellow-900/30 text-yellow-400'
              : 'bg-gray-800 text-gray-400'
          }`}>
            {article.source.credibilityScore} credibility
          </span>
        </div>

        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}
