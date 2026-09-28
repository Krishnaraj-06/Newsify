import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { mockAnalyses } from '../data/mockData';
import { generateAnalysis } from '../services/analysisService';
import { getCachedArticle } from '../services/articleCacheService';
import { addToAnalysisHistory, isStorySaved, saveStory } from '../services/storageService';
import { getUserProfile } from '../services/profileService';
import { personalizeArticle } from '../services/personalizationService';
import { ArticleAnalysis as ArticleAnalysisType, PersonalizedAnalysis } from '../types';
import { formatDate } from '../utils/dateUtils';

export default function ArticleAnalysis() {
  const { id } = useParams<{ id: string }>();
  const [saved, setSaved] = useState(false);
  const [analysis, setAnalysis] = useState<ArticleAnalysisType | null>(null);
  const [personalization, setPersonalization] = useState<PersonalizedAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    // Check if we have mock analysis first
    if (mockAnalyses[id]) {
      setAnalysis(mockAnalyses[id]);
      addToAnalysisHistory(mockAnalyses[id].article);
      setSaved(isStorySaved(mockAnalyses[id].article.id));
      
      // Generate personalized analysis
      const profile = getUserProfile();
      if (profile) {
        const personalizedAnalysis = personalizeArticle(mockAnalyses[id].article, profile);
        setPersonalization(personalizedAnalysis);
      }
      setLoading(false);
      return;
    }

    // Try to get from cache (session storage)
    const cachedArticle = getCachedArticle(id);
    if (cachedArticle) {
      const generatedAnalysis = generateAnalysis(cachedArticle);
      setAnalysis(generatedAnalysis);
      addToAnalysisHistory(cachedArticle);
      setSaved(isStorySaved(cachedArticle.id));
      
      const profile = getUserProfile();
      if (profile) {
        const personalizedAnalysis = personalizeArticle(cachedArticle, profile);
        setPersonalization(personalizedAnalysis);
      }
      setLoading(false);
      return;
    }

    // Try to get from localStorage (saved/history)
    import('../services/storageService').then(({ getAnalysisHistory, getSavedStories }) => {
      const history = getAnalysisHistory();
      const saved = getSavedStories();
      
      const historyArticle = history.find(h => h.article.id === id)?.article;
      const savedArticle = saved.find(s => s.article.id === id)?.article;
      
      const article = historyArticle || savedArticle;
      
      if (article) {
        const generatedAnalysis = generateAnalysis(article);
        setAnalysis(generatedAnalysis);
        addToAnalysisHistory(article);
        setSaved(isStorySaved(article.id));
        
        const profile = getUserProfile();
        if (profile) {
          const personalizedAnalysis = personalizeArticle(article, profile);
          setPersonalization(personalizedAnalysis);
        }
      }
      setLoading(false);
    });
  }, [id]);

  const handleSave = () => {
    if (analysis && !saved) {
      try {
        saveStory(analysis.article);
        setSaved(true);
      } catch (error) {
        console.error('Failed to save:', error);
      }
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-newsify-border rounded w-3/4"></div>
            <div className="h-32 bg-newsify-border rounded"></div>
            <div className="h-64 bg-newsify-border rounded"></div>
          </div>
        </div>
      </Layout>
    );
  }

  if (!analysis) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16 border border-newsify-border bg-newsify-dark">
            <h2 className="font-serif text-2xl font-bold mb-4">Article Not Found</h2>
            <p className="text-gray-400 mb-8">
              This article could not be loaded. It may have been removed or the link is invalid.
            </p>
            <Link
              to="/discover"
              className="inline-block px-6 py-3 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white font-medium"
            >
              Return to Discover
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const { article, summary, keyClaims, sentiment, entities, topics, relatedArticles, whyItMatters, uncertainty } = analysis;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-xs font-medium text-newsify-violet uppercase tracking-wider">
              {article.category}
            </span>
            <span className="text-xs text-gray-500">•</span>
            <span className="text-xs text-gray-500">{formatDate(article.publishedAt)}</span>
          </div>

          <h1 className="font-serif text-4xl font-bold mb-6 leading-tight">{article.title}</h1>

          <div className="flex items-center justify-between pb-6 border-b border-newsify-border">
            <div>
              <p className="text-sm font-medium mb-1">{article.source.name}</p>
              <p className="text-xs text-gray-500">{article.source.domain}</p>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`text-xs px-3 py-1 rounded ${
                article.source.credibilityScore === 'high' ? 'bg-green-900/30 text-green-400' :
                article.source.credibilityScore === 'medium' ? 'bg-yellow-900/30 text-yellow-400' : 'bg-gray-800 text-gray-400'
              }`}>
                {article.source.credibilityScore} credibility
              </span>
              <button onClick={handleSave} disabled={saved} className={`p-2 transition-colors ${
                saved ? 'text-newsify-violet cursor-default' : 'hover:bg-newsify-dark text-gray-400 hover:text-newsify-violet'
              }`} aria-label={saved ? 'Saved' : 'Save article'}>
                <svg className="w-5 h-5" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="mb-8 p-4 border border-newsify-violet/30 bg-newsify-violet/5">
          <div className="flex items-start space-x-3">
            <svg className="w-5 h-5 text-newsify-violet mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="text-sm font-medium mb-1">AI-Generated Analysis</p>
              <p className="text-xs text-gray-400">
                This analysis is generated by AI and should be used as a research tool, not an authoritative source. Always verify claims with original sources.
              </p>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-4">Summary</h2>
          <div className="bg-newsify-dark p-6 border border-newsify-border">
            <p className="text-gray-300 leading-relaxed">{summary}</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-4">Why This Matters</h2>
          <div className="bg-newsify-dark p-6 border border-newsify-border">
            <p className="text-gray-300 leading-relaxed">{whyItMatters}</p>
          </div>
        </section>

        {/* Personalized Relevance */}
        {personalization && personalization.relevance.isRelevant && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-bold mb-4">Why This Matters to You</h2>
            <div className="border border-newsify-violet/30 bg-newsify-violet/5 p-6">
              <div className="flex items-start space-x-3 mb-4">
                <svg className="w-5 h-5 text-newsify-violet mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div className="flex-1">
                  <p className="text-sm font-medium mb-2">Personal Relevance: {personalization.relevance.impact.toUpperCase()}</p>
                  <p className="text-sm text-gray-300">{personalization.relevance.explanation}</p>
                </div>
              </div>

              {personalization.relevance.matchingSkills.length > 0 && (
                <div className="mt-4 pt-4 border-t border-newsify-violet/20">
                  <p className="text-sm font-medium mb-2">Related to Your Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {personalization.relevance.matchingSkills.map(skill => (
                      <span key={skill.id} className="px-3 py-1 bg-newsify-violet/20 border border-newsify-violet/30 text-sm">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {personalization.relevance.affectedSkills.length > 0 && personalization.relevance.matchingSkills.length === 0 && (
                <div className="mt-4 pt-4 border-t border-newsify-violet/20">
                  <p className="text-sm font-medium mb-2">May Affect Your Work With:</p>
                  <div className="flex flex-wrap gap-2">
                    {personalization.relevance.affectedSkills.map(skill => (
                      <span key={skill.id} className="px-3 py-1 bg-newsify-black border border-newsify-border text-sm">
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {personalization.technologies.length > 0 && (
                <div className="mt-4 pt-4 border-t border-newsify-violet/20">
                  <p className="text-sm font-medium mb-2">Technologies Mentioned:</p>
                  <div className="flex flex-wrap gap-2">
                    {personalization.technologies.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-newsify-black border border-newsify-border text-sm">
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Skill Gaps */}
        {personalization && personalization.skillGaps.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-bold mb-4">Potential Skill Gaps</h2>
            <div className="space-y-4">
              {personalization.skillGaps.map((gap, i) => (
                <div key={i} className="bg-newsify-dark p-6 border border-newsify-border">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium">{gap.skillName}</h3>
                    <span className={`text-xs px-2 py-1 rounded ${
                      gap.priority === 'high' ? 'bg-red-900/30 text-red-400' :
                      gap.priority === 'medium' ? 'bg-yellow-900/30 text-yellow-400' : 'bg-gray-800 text-gray-400'
                    }`}>
                      {gap.priority} priority
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-2">{gap.reason}</p>
                  <p className="text-xs text-gray-500">Context: {gap.relatedToDevelopment}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Learning Recommendations */}
        {personalization && personalization.learningRecommendations.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-bold mb-4">Consider Learning</h2>
            <div className="space-y-4">
              {personalization.learningRecommendations.map((rec, i) => (
                <div key={i} className="bg-newsify-dark p-6 border border-newsify-border">
                  <h3 className="font-medium mb-2">{rec.skillName}</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="text-gray-500">Why: </span>
                      <span className="text-gray-300">{rec.reason}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Relevance to you: </span>
                      <span className="text-gray-300">{rec.relevanceToProfile}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Connection: </span>
                      <span className="text-gray-300">{rec.connectionToArticle}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Suggested level: </span>
                      <span className="text-gray-300 capitalize">{rec.suggestedLevel}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Prompt to create profile if not exists */}
        {!personalization && (
          <section className="mb-12">
            <div className="border border-newsify-violet/30 bg-newsify-violet/5 p-6">
              <h3 className="font-medium mb-2">Get Personalized Insights</h3>
              <p className="text-sm text-gray-400 mb-4">
                Create your tech profile to see how this development relates to your skills and career.
              </p>
              <Link
                to="/profile"
                className="inline-block px-6 py-2 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white"
              >
                Create Profile
              </Link>
            </div>
          </section>
        )}

        <section className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-4">Key Claims</h2>
          <div className="space-y-6">
            {keyClaims.map(claim => (
              <div key={claim.id} className="bg-newsify-dark p-6 border border-newsify-border">
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs px-2 py-1 rounded uppercase tracking-wider ${
                    claim.claimType === 'fact' ? 'bg-blue-900/30 text-blue-400' :
                    claim.claimType === 'opinion' ? 'bg-purple-900/30 text-purple-400' :
                    claim.claimType === 'prediction' ? 'bg-orange-900/30 text-orange-400' : 'bg-gray-800 text-gray-400'
                  }`}>
                    {claim.claimType}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    claim.confidence === 'high' ? 'bg-green-900/30 text-green-400' :
                    claim.confidence === 'medium' ? 'bg-yellow-900/30 text-yellow-400' : 'bg-red-900/30 text-red-400'
                  }`}>
                    {claim.confidence} confidence
                  </span>
                </div>
                <p className="text-gray-200 mb-4 font-medium">{claim.text}</p>
                {claim.evidence.length > 0 && (
                  <div className="border-t border-newsify-border pt-4">
                    <p className="text-sm font-medium mb-3">Evidence:</p>
                    <ul className="space-y-2">
                      {claim.evidence.map(ev => (
                        <li key={ev.id} className="flex items-start space-x-2 text-sm">
                          <span className={`mt-1 ${
                            ev.supportLevel === 'supports' ? 'text-green-400' :
                            ev.supportLevel === 'contradicts' ? 'text-red-400' : 'text-gray-400'
                          }`}>
                            {ev.supportLevel === 'supports' ? '✓' : ev.supportLevel === 'contradicts' ? '✗' : '○'}
                          </span>
                          <div className="flex-1">
                            <p className="text-gray-300">{ev.text}</p>
                            <p className="text-xs text-gray-500 mt-1">Source: {ev.source}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {uncertainty.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-bold mb-4">Uncertainty & Limitations</h2>
            <div className="bg-newsify-dark p-6 border border-newsify-border">
              <ul className="space-y-3">
                {uncertainty.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Sentiment</h2>
            <div className="bg-newsify-dark p-6 border border-newsify-border">
              <span className={`inline-block px-4 py-2 rounded capitalize ${
                sentiment === 'positive' ? 'bg-green-900/30 text-green-400' :
                sentiment === 'negative' ? 'bg-red-900/30 text-red-400' :
                sentiment === 'neutral' ? 'bg-gray-800 text-gray-400' : 'bg-purple-900/30 text-purple-400'
              }`}>
                {sentiment}
              </span>
            </div>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold mb-4">Key Entities</h2>
            <div className="bg-newsify-dark p-6 border border-newsify-border">
              <div className="flex flex-wrap gap-2">
                {entities.map((entity, index) => (
                  <span key={index} className="px-3 py-1 bg-newsify-black border border-newsify-border text-sm">
                    {entity.name}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="mb-12">
          <h2 className="font-serif text-2xl font-bold mb-4">Topics</h2>
          <div className="bg-newsify-dark p-6 border border-newsify-border">
            <div className="flex flex-wrap gap-2">
              {topics.map((topic, index) => (
                <span key={index} className="px-3 py-1 bg-newsify-violet/10 border border-newsify-violet/20 text-newsify-violet text-sm">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section className="mb-12">
            <h2 className="font-serif text-2xl font-bold mb-4">Related Coverage</h2>
            <div className="space-y-4">
              {relatedArticles.map(related => (
                <a key={related.id} href={related.url} target="_blank" rel="noopener noreferrer"
                  className="block bg-newsify-dark p-6 border border-newsify-border hover:border-newsify-violet transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`text-xs px-2 py-1 rounded ${
                      related.perspective === 'similar' ? 'bg-blue-900/30 text-blue-400' :
                      related.perspective === 'opposing' ? 'bg-orange-900/30 text-orange-400' : 'bg-gray-800 text-gray-400'
                    }`}>
                      {related.perspective} perspective
                    </span>
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-lg font-bold mb-2">{related.title}</h3>
                  <p className="text-sm text-gray-500">{related.source.name}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        <div className="pt-8 border-t border-newsify-border">
          <a href={article.url} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-newsify-violet hover:text-newsify-purple transition-colors">
            <span>Read original article at {article.source.name}</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </Layout>
  );
}
