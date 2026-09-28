import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { getSavedStories, removeSavedStory } from '../services/storageService';
import { SavedStory } from '../types';
import { formatDistanceToNow } from '../utils/dateUtils';

export default function Saved() {
  const [savedStories, setSavedStories] = useState<SavedStory[]>([]);

  useEffect(() => {
    loadSavedStories();
  }, []);

  const loadSavedStories = () => {
    setSavedStories(getSavedStories());
  };

  const handleRemove = (storyId: string) => {
    removeSavedStory(storyId);
    loadSavedStories();
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="font-serif text-4xl font-bold mb-4">Saved Stories</h1>
          <p className="text-gray-400 text-lg">
            Articles you've bookmarked for later review
          </p>
        </div>

        {savedStories.length > 0 ? (
          <div className="space-y-6">
            {savedStories.map(saved => (
              <div key={saved.id} className="border border-newsify-border bg-newsify-dark p-6">
                <div className="mb-4">
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-xs font-medium text-newsify-violet uppercase tracking-wider">
                      {saved.article.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {formatDistanceToNow(saved.article.publishedAt)}
                    </span>
                  </div>

                  <Link to={`/article/${saved.article.id}`}>
                    <h3 className="font-serif text-xl font-bold mb-3 leading-tight hover:text-newsify-violet transition-colors">
                      {saved.article.title}
                    </h3>
                  </Link>

                  {saved.article.excerpt && (
                    <p className="text-gray-400 text-sm mb-4">
                      {saved.article.excerpt}
                    </p>
                  )}

                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">{saved.article.source.name}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      saved.article.source.credibilityScore === 'high'
                        ? 'bg-green-900/30 text-green-400'
                        : saved.article.source.credibilityScore === 'medium'
                        ? 'bg-yellow-900/30 text-yellow-400'
                        : 'bg-gray-800 text-gray-400'
                    }`}>
                      {saved.article.source.credibilityScore} credibility
                    </span>
                  </div>
                </div>

                {saved.notes && (
                  <div className="mt-4 pt-4 border-t border-newsify-border">
                    <p className="text-sm font-medium mb-2">Notes:</p>
                    <p className="text-sm text-gray-400">{saved.notes}</p>
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-newsify-border flex items-center justify-between text-xs text-gray-500">
                  <span>Saved {saved.savedAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  <button 
                    onClick={() => handleRemove(saved.id)}
                    className="text-red-400 hover:text-red-300 transition-colors font-medium"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-newsify-border bg-newsify-dark">
            <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <p className="text-gray-400 mb-2">No saved stories yet</p>
            <p className="text-sm text-gray-500">Articles you save will appear here</p>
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
