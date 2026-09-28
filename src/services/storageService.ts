import { SavedStory, AnalysisHistoryItem, NewsArticle } from '../types';

const SAVED_STORIES_KEY = 'newsify_saved_stories';
const ANALYSIS_HISTORY_KEY = 'newsify_analysis_history';

export function getSavedStories(): SavedStory[] {
  try {
    const data = localStorage.getItem(SAVED_STORIES_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    // Convert date strings back to Date objects
    return parsed.map((item: SavedStory) => ({
      ...item,
      savedAt: new Date(item.savedAt),
      article: {
        ...item.article,
        publishedAt: new Date(item.article.publishedAt),
      },
    }));
  } catch (error) {
    console.error('Failed to load saved stories:', error);
    return [];
  }
}

export function saveStory(article: NewsArticle, notes?: string): void {
  try {
    const stories = getSavedStories();
    
    // Check if already saved
    if (stories.some(s => s.article.id === article.id)) {
      return;
    }

    const newStory: SavedStory = {
      id: `saved_${article.id}_${Date.now()}`,
      article,
      savedAt: new Date(),
      notes,
    };

    stories.unshift(newStory);
    localStorage.setItem(SAVED_STORIES_KEY, JSON.stringify(stories));
  } catch (error) {
    console.error('Failed to save story:', error);
    throw new Error('Failed to save story');
  }
}

export function removeSavedStory(storyId: string): void {
  try {
    const stories = getSavedStories();
    const filtered = stories.filter(s => s.id !== storyId);
    localStorage.setItem(SAVED_STORIES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to remove story:', error);
    throw new Error('Failed to remove story');
  }
}

export function isStorySaved(articleId: string): boolean {
  const stories = getSavedStories();
  return stories.some(s => s.article.id === articleId);
}

export function getAnalysisHistory(): AnalysisHistoryItem[] {
  try {
    const data = localStorage.getItem(ANALYSIS_HISTORY_KEY);
    if (!data) return [];
    
    const parsed = JSON.parse(data);
    // Convert date strings back to Date objects
    return parsed.map((item: AnalysisHistoryItem) => ({
      ...item,
      analyzedAt: new Date(item.analyzedAt),
      article: {
        ...item.article,
        publishedAt: new Date(item.article.publishedAt),
      },
    }));
  } catch (error) {
    console.error('Failed to load analysis history:', error);
    return [];
  }
}

export function addToAnalysisHistory(article: NewsArticle): void {
  try {
    const history = getAnalysisHistory();
    
    // Check if already in history (last 10 minutes)
    const recentCutoff = Date.now() - 10 * 60 * 1000;
    const alreadyAnalyzed = history.some(
      h => h.article.id === article.id && h.analyzedAt.getTime() > recentCutoff
    );
    
    if (alreadyAnalyzed) {
      return;
    }

    const newItem: AnalysisHistoryItem = {
      id: `history_${article.id}_${Date.now()}`,
      article,
      analyzedAt: new Date(),
    };

    history.unshift(newItem);
    
    // Keep only last 50 items
    const trimmed = history.slice(0, 50);
    localStorage.setItem(ANALYSIS_HISTORY_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Failed to add to history:', error);
  }
}

export function clearAnalysisHistory(): void {
  try {
    localStorage.removeItem(ANALYSIS_HISTORY_KEY);
  } catch (error) {
    console.error('Failed to clear history:', error);
    throw new Error('Failed to clear history');
  }
}
