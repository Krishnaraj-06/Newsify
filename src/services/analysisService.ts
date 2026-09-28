import { NewsArticle, ArticleAnalysis, Claim } from '../types';

// Generate detailed analysis for any article
export function generateAnalysis(article: NewsArticle): ArticleAnalysis {
  // Extract key topics from title and excerpt
  const text = `${article.title} ${article.excerpt || ''}`.toLowerCase();
  
  // Generate comprehensive summary
  const summary = generateDetailedSummary(article, text);

  // Generate multiple key claims
  const keyClaims = generateKeyClaims(article, text);

  // Determine sentiment from title/excerpt
  const sentiment = analyzeSentiment(text);

  // Extract entities
  const entities = extractEntities(text);

  // Extract topics
  const topics = extractTopics(text, article.category);

  // Generate why it matters
  const whyItMatters = generateWhyItMatters(article, text, topics);

  // Generate uncertainty notes
  const uncertainty = generateUncertaintyNotes(article, text);

  return {
    article,
    summary,
    keyClaims,
    sentiment,
    entities: entities.slice(0, 8),
    topics: topics.slice(0, 8),
    relatedArticles: [],
    whyItMatters,
    uncertainty,
    analyzedAt: new Date()
  };
}

function generateDetailedSummary(article: NewsArticle, text: string): string {
  const parts: string[] = [];
  
  // Opening
  parts.push(`This ${article.category} story from ${article.source.name} `);
  
  // Main content description
  if (text.includes('announce') || text.includes('launch')) {
    parts.push('announces significant developments in the technology sector. ');
  } else if (text.includes('report') || text.includes('reveal')) {
    parts.push('reveals important information about recent technological changes. ');
  } else if (text.includes('warn') || text.includes('concern')) {
    parts.push('highlights concerns and challenges facing the technology industry. ');
  } else {
    parts.push('provides insights into current developments in the technology landscape. ');
  }
  
  // Context
  if (article.excerpt) {
    parts.push(article.excerpt + ' ');
  }
  
  // Impact statement
  if (text.includes('ai') || text.includes('artificial intelligence')) {
    parts.push('This development is part of the broader evolution in artificial intelligence and machine learning technologies. ');
  } else if (text.includes('security') || text.includes('breach')) {
    parts.push('This relates to ongoing cybersecurity challenges facing organizations globally. ');
  } else if (text.includes('cloud')) {
    parts.push('This reflects the continuing transformation in cloud computing and infrastructure. ');
  }
  
  // Credibility note
  parts.push(`As reported by ${article.source.name} (credibility: ${article.source.credibilityScore}), `);
  parts.push('this information should be evaluated within the broader context of industry developments and verified through additional sources when making critical decisions.');
  
  return parts.join('');
}

function generateKeyClaims(article: NewsArticle, text: string): Claim[] {
  const claims: Claim[] = [];
  
  // Main claim
  claims.push({
    id: 'claim_1',
    text: article.title,
    claimType: text.includes('will') || text.includes('could') || text.includes('may') ? 'prediction' : 'fact',
    confidence: 'medium',
    evidence: [
      {
        id: 'ev_1',
        text: `Primary source: ${article.source.name}`,
        source: article.source.name,
        supportLevel: 'supports',
        url: article.url
      },
      {
        id: 'ev_2',
        text: `Published: ${article.publishedAt.toLocaleDateString()}. Source credibility rated as ${article.source.credibilityScore}.`,
        source: 'Source Assessment',
        supportLevel: 'supports'
      }
    ]
  });
  
  // Secondary claim based on content
  if (text.includes('expert') || text.includes('analyst')) {
    claims.push({
      id: 'claim_2',
      text: 'Industry experts and analysts have provided insights on this development',
      claimType: 'opinion',
      confidence: 'medium',
      evidence: [
        {
          id: 'ev_3',
          text: 'The article references expert opinions and analysis',
          source: article.source.name,
          supportLevel: 'supports',
          url: article.url
        }
      ]
    });
  }
  
  // Technology impact claim
  if (text.includes('impact') || text.includes('change') || text.includes('transform')) {
    claims.push({
      id: 'claim_3',
      text: 'This development may have implications for the technology industry',
      claimType: 'prediction',
      confidence: 'low',
      evidence: [
        {
          id: 'ev_4',
          text: 'Based on the scope and nature of the reported development',
          source: 'Analysis',
          supportLevel: 'neutral'
        }
      ]
    });
  }
  
  return claims;
}

function analyzeSentiment(text: string): 'positive' | 'negative' | 'neutral' | 'mixed' {
  const positiveWords = ['breakthrough', 'success', 'growth', 'improves', 'innovative', 'advance', 'achievement', 'gain', 'boost', 'surge'];
  const negativeWords = ['threat', 'concern', 'warning', 'risk', 'fail', 'decline', 'breach', 'attack', 'vulnerability', 'crisis'];
  
  let positiveCount = 0;
  let negativeCount = 0;
  
  for (const word of positiveWords) {
    if (text.includes(word)) positiveCount++;
  }
  
  for (const word of negativeWords) {
    if (text.includes(word)) negativeCount++;
  }
  
  if (positiveCount > 0 && negativeCount > 0) return 'mixed';
  if (positiveCount > negativeCount) return 'positive';
  if (negativeCount > positiveCount) return 'negative';
  return 'neutral';
}

function extractEntities(text: string) {
  const entities = [];
  
  // Tech companies
  const companies = [
    'google', 'microsoft', 'apple', 'amazon', 'meta', 'facebook',
    'openai', 'nvidia', 'tesla', 'ibm', 'oracle', 'salesforce',
    'adobe', 'intel', 'amd', 'qualcomm', 'spacex', 'twitter', 'x corp'
  ];
  
  for (const company of companies) {
    if (text.includes(company)) {
      entities.push({
        name: company === 'x corp' ? 'X Corp' : company.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        type: 'organization' as const,
        relevance: 0.85
      });
    }
  }
  
  // Technologies (as 'other' type)
  const technologies = [
    { name: 'Artificial Intelligence', keywords: ['ai', 'artificial intelligence', 'machine learning', 'ml'] },
    { name: 'Cloud Computing', keywords: ['cloud', 'aws', 'azure', 'gcp'] },
    { name: 'Blockchain', keywords: ['blockchain', 'crypto', 'bitcoin', 'ethereum', 'web3'] },
    { name: 'Cybersecurity', keywords: ['security', 'cybersecurity', 'breach', 'hack', 'vulnerability'] },
    { name: 'Quantum Computing', keywords: ['quantum'] },
    { name: 'Internet of Things', keywords: ['iot', 'internet of things'] },
    { name: '5G Technology', keywords: ['5g', 'telecommunications'] },
  ];
  
  for (const tech of technologies) {
    if (tech.keywords.some(keyword => text.includes(keyword))) {
      entities.push({
        name: tech.name,
        type: 'other' as const,
        relevance: 0.9
      });
    }
  }
  
  return entities;
}

function extractTopics(text: string, category: string): string[] {
  const topics = new Set<string>();
  
  // Add category
  topics.add(category.charAt(0).toUpperCase() + category.slice(1));
  
  // Technology topics
  const topicMap = [
    { topic: 'Artificial Intelligence', keywords: ['ai', 'artificial intelligence', 'machine learning', 'deep learning', 'neural network'] },
    { topic: 'Machine Learning', keywords: ['machine learning', 'ml', 'model', 'training'] },
    { topic: 'Cloud Computing', keywords: ['cloud', 'saas', 'paas', 'iaas', 'serverless'] },
    { topic: 'Cybersecurity', keywords: ['security', 'cybersecurity', 'encryption', 'breach', 'vulnerability'] },
    { topic: 'Blockchain', keywords: ['blockchain', 'crypto', 'decentralized', 'web3'] },
    { topic: 'Quantum Computing', keywords: ['quantum'] },
    { topic: 'Data Science', keywords: ['data science', 'analytics', 'big data'] },
    { topic: 'DevOps', keywords: ['devops', 'ci/cd', 'kubernetes', 'docker', 'container'] },
    { topic: 'Web Development', keywords: ['web', 'frontend', 'backend', 'fullstack', 'javascript', 'react', 'angular'] },
    { topic: 'Mobile Development', keywords: ['mobile', 'ios', 'android', 'app'] },
    { topic: 'Software Engineering', keywords: ['software', 'programming', 'code', 'development'] },
    { topic: 'Open Source', keywords: ['open source', 'github', 'oss'] },
    { topic: 'Privacy', keywords: ['privacy', 'gdpr', 'data protection'] },
    { topic: 'Industry Trends', keywords: ['trend', 'future', 'innovation'] },
  ];
  
  for (const item of topicMap) {
    if (item.keywords.some(keyword => text.includes(keyword))) {
      topics.add(item.topic);
    }
  }
  
  return Array.from(topics);
}

function generateWhyItMatters(_article: NewsArticle, text: string, topics: string[]): string {
  const parts: string[] = [];
  
  parts.push('This story is significant for several reasons: ');
  
  // Technology professionals
  if (topics.some(t => ['Artificial Intelligence', 'Cloud Computing', 'Cybersecurity'].includes(t))) {
    parts.push('It reflects important shifts in core technologies that affect how software is built and deployed. ');
  }
  
  // Industry impact
  if (text.includes('industry') || text.includes('market') || text.includes('company')) {
    parts.push('The developments reported here may influence industry practices and competitive dynamics. ');
  }
  
  // Skills relevance
  if (topics.length > 2) {
    parts.push(`It touches on multiple relevant areas (${topics.slice(0, 3).join(', ')}), suggesting broad implications. `);
  }
  
  // Future implications
  if (text.includes('future') || text.includes('next') || text.includes('coming')) {
    parts.push('Understanding these trends helps in anticipating where the industry is heading and what skills may become more valuable. ');
  }
  
  // Practical impact
  parts.push('For technology professionals, staying informed about such developments helps in making better decisions about learning paths, project choices, and career development. ');
  
  // Context requirement
  parts.push('However, this single article provides only one perspective. Consider seeking additional sources and analysis before making significant decisions based on this information.');
  
  return parts.join('');
}

function generateUncertaintyNotes(article: NewsArticle, text: string): string[] {
  const notes: string[] = [];
  
  // Source limitations
  notes.push(`This analysis is based on a single article from ${article.source.name}. Full context may require additional sources.`);
  
  // Prediction uncertainty
  if (text.includes('will') || text.includes('could') || text.includes('may') || text.includes('predict')) {
    notes.push('The article contains predictions or projections. Future outcomes are inherently uncertain and may differ from stated expectations.');
  }
  
  // Technical details
  if (text.includes('technical') || text.includes('engineer') || text.includes('develop')) {
    notes.push('Technical details may be simplified for general audiences. Deeper technical understanding may require specialized sources.');
  }
  
  // Long-term impact
  notes.push('Long-term implications and industry impact require time to fully understand. Initial reports may not capture all consequences.');
  
  // Bias awareness
  if (article.source.credibilityScore === 'medium' || article.source.credibilityScore === 'low') {
    notes.push('Source credibility is rated as ' + article.source.credibilityScore + '. Consider cross-referencing with highly credible sources.');
  }
  
  // Analysis limitations
  notes.push('This AI-generated analysis is intended to assist understanding, not replace critical thinking. Verify important claims independently.');
  
  return notes;
}
