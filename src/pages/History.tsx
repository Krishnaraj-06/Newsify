import { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import { Link } from 'react-router-dom';
import { getAnalysisHistory, clearAnalysisHistory } from '../services/storageService';
import { AnalysisHistoryItem } from '../types';
import { formatDate } from '../utils/dateUtils';

export default function History() {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    setHistory(getAnalysisHistory());
  };

  const handleClearHistory = () => {
    if (confirm('Are you sure you want to clear all analysis history?')) {
      clearAnalysisHistory();
      loadHistory();
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-4xl font-bold mb-4">Analysis History</h1>
            <p className="text-gray-400 text-lg">
              Recently analyzed articles and stories
            </p>
          </div>
          {history.length > 0 && (
            <button
              onClick={handleClearHistory}
              className="px-4 py-2 text-sm text-red-400 hover:text-red-300 border border-red-900/30 hover:border-red-800 transition-colors"
            >
              Clear History
            </button>
          )}
        </div>

        {history.length > 0 ? (
          <div className="space-y-4">
            {history.map(item => (
              <Link
                key={item.id}
                to={`/article/${item.article.id}`}
                className="block border border-newsify-border bg-newsify-dark p-6 hover:border-newsify-violet transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-xs font-medium text-newsify-violet uppercase tracking-wider">
                        {item.article.category}
                      </span>
                      <span className="text-xs text-gray-500">•</span>
                      <span className="text-xs text-gray-500">{item.article.source.name}</span>
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-2">{item.article.title}</h3>
                    <p className="text-sm text-gray-500">
                      Analyzed {formatDate(item.analyzedAt)}
                    </p>
                  </div>
                  <svg className="w-5 h-5 text-gray-500 flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-newsify-border bg-newsify-dark">
            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-400 mb-2">No analysis history</p>
            <p className="text-sm text-gray-500">Articles you analyze will appear here</p>
            <Link 
              to="/discover"
              className="inline-block mt-6 px-6 py-3 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white font-medium"
            >
              Discover News
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
