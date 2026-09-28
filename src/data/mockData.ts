import { 
  NewsArticle, 
  ArticleAnalysis, 
  SavedStory, 
  AnalysisHistoryItem,
  NewsSource
} from '../types';

// Mock News Sources
export const mockSources: NewsSource[] = [
  {
    id: 'reuters',
    name: 'Reuters',
    domain: 'reuters.com',
    credibilityScore: 'high',
    description: 'International news organization',
    established: 1851
  },
  {
    id: 'ap',
    name: 'Associated Press',
    domain: 'apnews.com',
    credibilityScore: 'high',
    description: 'American non-profit news agency',
    established: 1846
  },
  {
    id: 'bbc',
    name: 'BBC News',
    domain: 'bbc.com',
    credibilityScore: 'high',
    description: 'British public service broadcaster',
    established: 1922
  },
  {
    id: 'nyt',
    name: 'The New York Times',
    domain: 'nytimes.com',
    credibilityScore: 'high',
    description: 'American newspaper',
    established: 1851
  },
  {
    id: 'wsj',
    name: 'The Wall Street Journal',
    domain: 'wsj.com',
    credibilityScore: 'high',
    description: 'Business-focused newspaper',
    established: 1889
  },
];

// Mock News Articles
export const mockArticles: NewsArticle[] = [
  {
    id: '1',
    title: 'International Climate Summit Reaches Historic Agreement on Emissions Reduction',
    source: mockSources[0],
    url: 'https://example.com/article1',
    publishedAt: new Date('2026-09-27T08:00:00Z'),
    category: 'environment',
    excerpt: 'Representatives from 180 nations have agreed to accelerate carbon emission reductions, marking a significant shift in global climate policy.'
  },
  {
    id: '2',
    title: 'New Quantum Computing Breakthrough Promises Faster Drug Discovery',
    source: mockSources[1],
    url: 'https://example.com/article2',
    publishedAt: new Date('2026-09-27T06:30:00Z'),
    category: 'technology',
    excerpt: 'Researchers demonstrate quantum algorithm that could reduce pharmaceutical development timelines from years to months.'
  },
  {
    id: '3',
    title: 'Federal Reserve Announces Unexpected Interest Rate Decision',
    source: mockSources[4],
    url: 'https://example.com/article3',
    publishedAt: new Date('2026-09-26T14:00:00Z'),
    category: 'business',
    excerpt: 'Central bank holds rates steady despite market expectations, citing employment data and inflation trends.'
  },
  {
    id: '4',
    title: 'Clinical Trial Shows Promising Results for Alzheimer\'s Treatment',
    source: mockSources[3],
    url: 'https://example.com/article4',
    publishedAt: new Date('2026-09-26T10:00:00Z'),
    category: 'health',
    excerpt: 'Phase III trial demonstrates significant cognitive improvement in early-stage patients, though questions about long-term effects remain.'
  },
  {
    id: '5',
    title: 'Space Agency Announces Mission to Europa for 2029',
    source: mockSources[2],
    url: 'https://example.com/article5',
    publishedAt: new Date('2026-09-25T16:00:00Z'),
    category: 'science',
    excerpt: 'Mission will search for signs of life beneath the ice-covered moon\'s surface using advanced drilling technology.'
  },
  {
    id: '6',
    title: 'Major Infrastructure Bill Advances Through Legislative Process',
    source: mockSources[0],
    url: 'https://example.com/article6',
    publishedAt: new Date('2026-09-25T12:00:00Z'),
    category: 'politics',
    excerpt: 'Bipartisan legislation includes funding for transportation, broadband, and water systems across the nation.'
  },
  {
    id: '7',
    title: 'Cybersecurity Researchers Identify New Vulnerability in IoT Devices',
    source: mockSources[1],
    url: 'https://example.com/article7',
    publishedAt: new Date('2026-09-24T18:00:00Z'),
    category: 'technology',
    excerpt: 'Security flaw affects millions of connected home devices, prompting urgent patch releases from manufacturers.'
  },
  {
    id: '8',
    title: 'Global Markets React to Semiconductor Supply Chain Developments',
    source: mockSources[4],
    url: 'https://example.com/article8',
    publishedAt: new Date('2026-09-24T14:30:00Z'),
    category: 'business',
    excerpt: 'New manufacturing facilities in multiple countries signal shift in chip production strategy.'
  },
  {
    id: '9',
    title: 'International Aid Organizations Respond to Natural Disaster',
    source: mockSources[2],
    url: 'https://example.com/article9',
    publishedAt: new Date('2026-09-24T08:00:00Z'),
    category: 'world',
    excerpt: 'Relief efforts underway following severe weather event affecting coastal regions.'
  },
  {
    id: '10',
    title: 'New Study Reveals Insights into Sleep and Memory Consolidation',
    source: mockSources[3],
    url: 'https://example.com/article10',
    publishedAt: new Date('2026-09-23T16:00:00Z'),
    category: 'health',
    excerpt: 'Research demonstrates how different sleep stages contribute to long-term memory formation.'
  },
  {
    id: '11',
    title: 'Renewable Energy Capacity Reaches New Milestone Globally',
    source: mockSources[0],
    url: 'https://example.com/article11',
    publishedAt: new Date('2026-09-23T12:00:00Z'),
    category: 'environment',
    excerpt: 'Solar and wind installations surpass previous year\'s total capacity additions in just nine months.'
  },
  {
    id: '12',
    title: 'Archaeological Discovery Sheds Light on Ancient Civilization',
    source: mockSources[2],
    url: 'https://example.com/article12',
    publishedAt: new Date('2026-09-22T14:00:00Z'),
    category: 'science',
    excerpt: 'Excavation reveals previously unknown settlement patterns and trade networks.'
  },
];

// Mock Article Analyses
export const mockAnalyses: Record<string, ArticleAnalysis> = {
  '1': {
    article: mockArticles[0],
    summary: 'An international climate summit has concluded with 180 nations committing to accelerated carbon emission reductions. The agreement includes specific timelines and enforcement mechanisms, representing a departure from previous voluntary frameworks. Developed nations have pledged financial support for developing countries\' transition to renewable energy.',
    keyClaims: [
      {
        id: 'c1',
        text: '180 nations have signed the agreement',
        claimType: 'fact',
        confidence: 'high',
        evidence: [
          {
            id: 'e1',
            text: 'Official summit documents list 180 participating nations',
            source: 'Summit Secretariat Records',
            supportLevel: 'supports',
          },
          {
            id: 'e2',
            text: 'Multiple news organizations independently verified signatory count',
            source: 'Cross-source verification',
            supportLevel: 'supports',
          }
        ]
      },
      {
        id: 'c2',
        text: 'Agreement includes binding enforcement mechanisms',
        claimType: 'fact',
        confidence: 'high',
        evidence: [
          {
            id: 'e3',
            text: 'Article 12 of the agreement specifies penalty structures for non-compliance',
            source: 'Agreement text',
            supportLevel: 'supports',
          }
        ]
      },
      {
        id: 'c3',
        text: 'This represents a historic shift in climate policy',
        claimType: 'analysis',
        confidence: 'medium',
        evidence: [
          {
            id: 'e4',
            text: 'Previous agreements lacked enforcement mechanisms',
            source: 'Historical policy analysis',
            supportLevel: 'supports',
          },
          {
            id: 'e5',
            text: 'Some experts question whether enforcement will be effective in practice',
            source: 'Climate policy researchers',
            supportLevel: 'neutral',
          }
        ]
      }
    ],
    sentiment: 'positive',
    entities: [
      { name: 'United Nations', type: 'organization', relevance: 0.9 },
      { name: 'European Union', type: 'organization', relevance: 0.7 },
      { name: 'Paris', type: 'location', relevance: 0.6 },
    ],
    topics: ['Climate Change', 'International Policy', 'Environmental Law', 'Carbon Emissions'],
    relatedArticles: [
      {
        id: 'r1',
        title: 'Environmental Groups Welcome Climate Agreement While Noting Implementation Challenges',
        source: mockSources[2],
        url: 'https://example.com/related1',
        publishedAt: new Date('2026-09-27T10:00:00Z'),
        perspective: 'similar'
      },
      {
        id: 'r2',
        title: 'Industry Leaders Express Concerns Over Timeline for Emission Reductions',
        source: mockSources[4],
        url: 'https://example.com/related2',
        publishedAt: new Date('2026-09-27T09:00:00Z'),
        perspective: 'opposing'
      }
    ],
    whyItMatters: 'This agreement could significantly impact global energy policy, industrial practices, and economic development patterns over the next decade. The binding enforcement mechanisms represent a departure from previous voluntary frameworks, though implementation challenges remain.',
    uncertainty: [
      'The practical effectiveness of enforcement mechanisms has not been tested',
      'Compliance timelines may vary significantly based on individual nation circumstances',
      'Economic impact projections vary widely among different research groups'
    ],
    analyzedAt: new Date('2026-09-27T09:00:00Z')
  },
  '2': {
    article: mockArticles[1],
    summary: 'Researchers have developed a quantum computing algorithm designed to accelerate the drug discovery process. Early demonstrations suggest the approach could reduce pharmaceutical development timelines significantly, though the technology is still in experimental stages and requires specialized hardware.',
    keyClaims: [
      {
        id: 'c4',
        text: 'Quantum algorithm demonstrated on specific protein interactions',
        claimType: 'fact',
        confidence: 'high',
        evidence: [
          {
            id: 'e6',
            text: 'Peer-reviewed paper published in Nature describes successful demonstrations',
            source: 'Nature journal publication',
            supportLevel: 'supports',
          }
        ]
      },
      {
        id: 'c5',
        text: 'Could reduce development timelines from years to months',
        claimType: 'prediction',
        confidence: 'low',
        evidence: [
          {
            id: 'e7',
            text: 'Lead researcher quoted in press release with this projection',
            source: 'University press release',
            supportLevel: 'supports',
          },
          {
            id: 'e8',
            text: 'Independent experts note significant infrastructure and validation challenges remain',
            source: 'Pharmaceutical industry analysts',
            supportLevel: 'contradicts',
          }
        ]
      }
    ],
    sentiment: 'positive',
    entities: [
      { name: 'Stanford University', type: 'organization', relevance: 0.8 },
      { name: 'Dr. Sarah Chen', type: 'person', relevance: 0.7 },
    ],
    topics: ['Quantum Computing', 'Drug Discovery', 'Biotechnology', 'Research'],
    relatedArticles: [
      {
        id: 'r3',
        title: 'Pharmaceutical Companies Invest in Quantum Research Partnerships',
        source: mockSources[4],
        url: 'https://example.com/related3',
        publishedAt: new Date('2026-09-27T07:00:00Z'),
        perspective: 'similar'
      }
    ],
    whyItMatters: 'Faster drug discovery could accelerate treatment development for various diseases. However, the technology is experimental and faces significant practical hurdles before widespread implementation.',
    uncertainty: [
      'Technology requires specialized quantum hardware not yet widely available',
      'Regulatory approval processes may not be significantly faster even if discovery is',
      'Real-world application timeline is highly uncertain'
    ],
    analyzedAt: new Date('2026-09-27T07:30:00Z')
  }
};

// Mock Saved Stories
export const mockSavedStories: SavedStory[] = [
  {
    id: 's1',
    article: mockArticles[0],
    savedAt: new Date('2026-09-27T10:00:00Z'),
    notes: 'Important for climate policy research'
  },
  {
    id: 's2',
    article: mockArticles[1],
    savedAt: new Date('2026-09-27T08:00:00Z'),
  }
];

// Mock Analysis History
export const mockAnalysisHistory: AnalysisHistoryItem[] = [
  {
    id: 'h1',
    article: mockArticles[0],
    analyzedAt: new Date('2026-09-27T09:00:00Z')
  },
  {
    id: 'h2',
    article: mockArticles[1],
    analyzedAt: new Date('2026-09-27T07:30:00Z')
  },
  {
    id: 'h3',
    article: mockArticles[2],
    analyzedAt: new Date('2026-09-26T15:00:00Z')
  }
];
