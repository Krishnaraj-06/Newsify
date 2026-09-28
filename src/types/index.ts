export type NewsCategory = 
  | 'politics'
  | 'technology'
  | 'business'
  | 'science'
  | 'health'
  | 'environment'
  | 'world'
  | 'national';

export type Sentiment = 'positive' | 'negative' | 'neutral' | 'mixed';

export type CredibilityScore = 'high' | 'medium' | 'low' | 'unknown';

export interface NewsSource {
  id: string;
  name: string;
  domain: string;
  credibilityScore: CredibilityScore;
  description?: string;
  established?: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  source: NewsSource;
  url: string;
  publishedAt: Date;
  category: NewsCategory;
  imageUrl?: string;
  excerpt?: string;
}

export interface Entity {
  name: string;
  type: 'person' | 'organization' | 'location' | 'event' | 'other';
  relevance: number;
}

export interface Claim {
  id: string;
  text: string;
  claimType: 'fact' | 'opinion' | 'prediction' | 'analysis';
  evidence: Evidence[];
  confidence: 'high' | 'medium' | 'low';
}

export interface Evidence {
  id: string;
  text: string;
  source: string;
  supportLevel: 'supports' | 'contradicts' | 'neutral';
  url?: string;
}

export interface RelatedArticle {
  id: string;
  title: string;
  source: NewsSource;
  url: string;
  publishedAt: Date;
  perspective: 'similar' | 'opposing' | 'neutral';
}

export interface ArticleAnalysis {
  article: NewsArticle;
  summary: string;
  keyClaims: Claim[];
  sentiment: Sentiment;
  entities: Entity[];
  topics: string[];
  relatedArticles: RelatedArticle[];
  whyItMatters: string;
  uncertainty: string[];
  analyzedAt: Date;
}

export interface SavedStory {
  id: string;
  article: NewsArticle;
  savedAt: Date;
  notes?: string;
}

export interface AnalysisHistoryItem {
  id: string;
  article: NewsArticle;
  analyzedAt: Date;
}

export interface SearchFilters {
  categories: NewsCategory[];
  sources: string[];
  dateFrom?: Date;
  dateTo?: Date;
  sentiment?: Sentiment;
}

// User Profile Types
export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type SkillCategory = 
  | 'programming-language'
  | 'framework'
  | 'database'
  | 'cloud'
  | 'tool'
  | 'ai-ml'
  | 'other';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience?: number;
}

export interface UserProfile {
  id: string;
  skills: Skill[];
  interests: string[];
  careerGoal?: string;
  role?: string;
  experienceLevel?: 'entry' | 'mid' | 'senior' | 'lead';
  createdAt: Date;
  updatedAt: Date;
}

// Personalized Analysis Types
export interface TechnologyMention {
  name: string;
  category: SkillCategory;
  context: string;
  relevance: 'high' | 'medium' | 'low';
}

export interface PersonalRelevance {
  isRelevant: boolean;
  matchingSkills: Skill[];
  affectedSkills: Skill[];
  relatedInterests: string[];
  explanation: string;
  impact: 'high' | 'medium' | 'low';
}

export interface SkillGap {
  skillName: string;
  category: SkillCategory;
  reason: string;
  priority: 'high' | 'medium' | 'low';
  relatedToDevelopment: string;
}

export interface LearningRecommendation {
  skillName: string;
  category: SkillCategory;
  reason: string;
  relevanceToProfile: string;
  connectionToArticle: string;
  suggestedLevel: SkillLevel;
}

export interface PersonalizedAnalysis {
  technologies: TechnologyMention[];
  relevance: PersonalRelevance;
  skillGaps: SkillGap[];
  learningRecommendations: LearningRecommendation[];
}
