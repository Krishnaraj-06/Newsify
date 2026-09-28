import { 
  UserProfile, 
  NewsArticle, 
  PersonalizedAnalysis, 
  TechnologyMention, 
  PersonalRelevance,
  SkillGap,
  LearningRecommendation,
  SkillCategory 
} from '../types';

// Extract technologies mentioned in article
export function extractTechnologies(article: NewsArticle): TechnologyMention[] {
  const text = `${article.title} ${article.excerpt || ''}`.toLowerCase();
  const technologies: TechnologyMention[] = [];

  const techPatterns: Array<{pattern: RegExp; name: string; category: SkillCategory}> = [
    // AI/ML
    { pattern: /\b(artificial intelligence|AI)\b/i, name: 'Artificial Intelligence', category: 'ai-ml' },
    { pattern: /\bmachine learning\b/i, name: 'Machine Learning', category: 'ai-ml' },
    { pattern: /\bdeep learning\b/i, name: 'Deep Learning', category: 'ai-ml' },
    { pattern: /\bllm|large language model/i, name: 'Large Language Models', category: 'ai-ml' },
    { pattern: /\btensorflow\b/i, name: 'TensorFlow', category: 'ai-ml' },
    { pattern: /\bpytorch\b/i, name: 'PyTorch', category: 'ai-ml' },
    { pattern: /\bopenai\b/i, name: 'OpenAI', category: 'ai-ml' },
    
    // Programming Languages
    { pattern: /\bpython\b/i, name: 'Python', category: 'programming-language' },
    { pattern: /\bjavascript\b/i, name: 'JavaScript', category: 'programming-language' },
    { pattern: /\btypescript\b/i, name: 'TypeScript', category: 'programming-language' },
    { pattern: /\brust\b/i, name: 'Rust', category: 'programming-language' },
    { pattern: /\bgo\b/i, name: 'Go', category: 'programming-language' },
    { pattern: /\bjava\b/i, name: 'Java', category: 'programming-language' },
    
    // Frameworks
    { pattern: /\breact\b/i, name: 'React', category: 'framework' },
    { pattern: /\bnext\.?js\b/i, name: 'Next.js', category: 'framework' },
    { pattern: /\bvue\b/i, name: 'Vue', category: 'framework' },
    { pattern: /\bangular\b/i, name: 'Angular', category: 'framework' },
    { pattern: /\bdjango\b/i, name: 'Django', category: 'framework' },
    
    // Cloud
    { pattern: /\baws|amazon web services\b/i, name: 'AWS', category: 'cloud' },
    { pattern: /\bazure\b/i, name: 'Azure', category: 'cloud' },
    { pattern: /\bgcp|google cloud\b/i, name: 'Google Cloud', category: 'cloud' },
    { pattern: /\bkubernetes\b/i, name: 'Kubernetes', category: 'cloud' },
    { pattern: /\bdocker\b/i, name: 'Docker', category: 'tool' },
    
    // Databases
    { pattern: /\bpostgresql|postgres\b/i, name: 'PostgreSQL', category: 'database' },
    { pattern: /\bmongodb\b/i, name: 'MongoDB', category: 'database' },
    { pattern: /\bmysql\b/i, name: 'MySQL', category: 'database' },
    { pattern: /\bredis\b/i, name: 'Redis', category: 'database' },
  ];

  for (const { pattern, name, category } of techPatterns) {
    if (pattern.test(text)) {
      technologies.push({
        name,
        category,
        context: article.title,
        relevance: 'medium'
      });
    }
  }

  return technologies;
}

// Analyze personal relevance
export function analyzeRelevance(
  article: NewsArticle,
  profile: UserProfile,
  technologies: TechnologyMention[]
): PersonalRelevance {
  const matchingSkills = profile.skills.filter(skill =>
    technologies.some(tech => 
      tech.name.toLowerCase().includes(skill.name.toLowerCase()) ||
      skill.name.toLowerCase().includes(tech.name.toLowerCase())
    )
  );

  const affectedSkills = profile.skills.filter(skill => {
    const skillLower = skill.name.toLowerCase();
    const articleText = `${article.title} ${article.excerpt || ''}`.toLowerCase();
    
    // Check if article mentions skill or related terms
    return articleText.includes(skillLower) ||
           technologies.some(tech => tech.category === skill.category);
  });

  const relatedInterests = profile.interests.filter(interest =>
    `${article.title} ${article.excerpt || ''}`.toLowerCase().includes(interest.toLowerCase())
  );

  const isRelevant = matchingSkills.length > 0 || 
                     affectedSkills.length > 0 || 
                     relatedInterests.length > 0 ||
                     technologies.length > 0;

  let explanation = '';
  let impact: 'high' | 'medium' | 'low' = 'low';

  if (matchingSkills.length > 0) {
    explanation = `This development relates to your skills in ${matchingSkills.map(s => s.name).join(', ')}. `;
    impact = 'high';
  } else if (affectedSkills.length > 0) {
    explanation = `This may affect your work with ${affectedSkills.map(s => s.name).join(', ')}. `;
    impact = 'medium';
  } else if (relatedInterests.length > 0) {
    explanation = `This aligns with your interest in ${relatedInterests.join(', ')}. `;
    impact = 'medium';
  } else if (technologies.length > 0) {
    explanation = `This covers ${technologies.map(t => t.name).join(', ')}, which may be relevant to your technical background. `;
    impact = 'low';
  } else {
    explanation = 'This article does not directly relate to your current profile. ';
  }

  return {
    isRelevant,
    matchingSkills,
    affectedSkills,
    relatedInterests,
    explanation,
    impact
  };
}

// Identify skill gaps
export function identifySkillGaps(
  technologies: TechnologyMention[],
  profile: UserProfile,
  relevance: PersonalRelevance
): SkillGap[] {
  const gaps: SkillGap[] = [];

  // Find mentioned technologies user doesn't have
  for (const tech of technologies) {
    const hasSkill = profile.skills.some(skill =>
      skill.name.toLowerCase().includes(tech.name.toLowerCase()) ||
      tech.name.toLowerCase().includes(skill.name.toLowerCase())
    );

    if (!hasSkill && tech.relevance !== 'low') {
      // Only suggest gap if it's relevant to their existing skills
      const relatedSkills = profile.skills.filter(s => s.category === tech.category);
      
      if (relatedSkills.length > 0 || relevance.isRelevant) {
        gaps.push({
          skillName: tech.name,
          category: tech.category,
          reason: `This technology is mentioned in the article and relates to ${tech.category}`,
          priority: tech.relevance === 'high' ? 'high' : 'medium',
          relatedToDevelopment: tech.context
        });
      }
    }
  }

  return gaps.slice(0, 3); // Limit to top 3 gaps
}

// Generate learning recommendations
export function generateLearningRecommendations(
  technologies: TechnologyMention[],
  profile: UserProfile,
  relevance: PersonalRelevance,
  article: NewsArticle
): LearningRecommendation[] {
  const recommendations: LearningRecommendation[] = [];

  for (const tech of technologies) {
    const hasSkill = profile.skills.some(skill =>
      skill.name.toLowerCase().includes(tech.name.toLowerCase())
    );

    if (!hasSkill) {
      // Find connection to existing skills
      const relatedSkills = profile.skills.filter(s => s.category === tech.category);
      
      if (relatedSkills.length > 0) {
        recommendations.push({
          skillName: tech.name,
          category: tech.category,
          reason: `Relevant to your current ${tech.category} skills`,
          relevanceToProfile: `Complements your experience with ${relatedSkills.map(s => s.name).join(', ')}`,
          connectionToArticle: `Featured in: ${article.title}`,
          suggestedLevel: 'beginner'
        });
      } else if (relevance.isRelevant) {
        // Suggest if article is relevant overall
        recommendations.push({
          skillName: tech.name,
          category: tech.category,
          reason: 'Increasingly relevant in the industry',
          relevanceToProfile: 'Worth exploring based on this development',
          connectionToArticle: `Mentioned in: ${article.title}`,
          suggestedLevel: 'beginner'
        });
      }
    }
  }

  return recommendations.slice(0, 3); // Limit to top 3 recommendations
}

// Main personalization function
export function personalizeArticle(
  article: NewsArticle,
  profile: UserProfile | null
): PersonalizedAnalysis | null {
  if (!profile || profile.skills.length === 0) {
    return null;
  }

  const technologies = extractTechnologies(article);
  const relevance = analyzeRelevance(article, profile, technologies);
  const skillGaps = identifySkillGaps(technologies, profile, relevance);
  const learningRecommendations = generateLearningRecommendations(
    technologies,
    profile,
    relevance,
    article
  );

  return {
    technologies,
    relevance,
    skillGaps,
    learningRecommendations
  };
}
