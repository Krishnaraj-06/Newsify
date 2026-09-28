import { UserProfile, Skill, SkillCategory } from '../types';

const PROFILE_KEY = 'newsify_user_profile';

export function getUserProfile(): UserProfile | null {
  try {
    const data = localStorage.getItem(PROFILE_KEY);
    if (!data) return null;
    
    const profile = JSON.parse(data);
    return {
      ...profile,
      createdAt: new Date(profile.createdAt),
      updatedAt: new Date(profile.updatedAt),
    };
  } catch (error) {
    console.error('Failed to load profile:', error);
    return null;
  }
}

export function saveUserProfile(profile: Partial<UserProfile>): void {
  try {
    const existing = getUserProfile();
    const updated: UserProfile = {
      id: existing?.id || `profile_${Date.now()}`,
      skills: profile.skills || existing?.skills || [],
      interests: profile.interests || existing?.interests || [],
      careerGoal: profile.careerGoal ?? existing?.careerGoal,
      role: profile.role ?? existing?.role,
      experienceLevel: profile.experienceLevel ?? existing?.experienceLevel,
      createdAt: existing?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to save profile:', error);
    throw new Error('Failed to save profile');
  }
}

export function addSkill(skill: Omit<Skill, 'id'>): void {
  const profile = getUserProfile();
  const newSkill: Skill = {
    ...skill,
    id: `skill_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
  };
  
  saveUserProfile({
    skills: [...(profile?.skills || []), newSkill],
  });
}

export function removeSkill(skillId: string): void {
  const profile = getUserProfile();
  if (!profile) return;
  
  saveUserProfile({
    skills: profile.skills.filter(s => s.id !== skillId),
  });
}

export function updateSkill(skillId: string, updates: Partial<Skill>): void {
  const profile = getUserProfile();
  if (!profile) return;
  
  saveUserProfile({
    skills: profile.skills.map(s => 
      s.id === skillId ? { ...s, ...updates } : s
    ),
  });
}

export function hasProfile(): boolean {
  return getUserProfile() !== null;
}

// Resume parsing helper
export function extractSkillsFromText(text: string): Array<{name: string; category: SkillCategory}> {
  const skillPatterns: Record<SkillCategory, string[]> = {
    'programming-language': [
      'javascript', 'typescript', 'python', 'java', 'c\\+\\+', 'c#', 'ruby', 'go', 'rust',
      'php', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'haskell', 'elixir'
    ],
    'framework': [
      'react', 'angular', 'vue', 'next\\.js', 'nuxt', 'svelte', 'express', 'django',
      'flask', 'fastapi', 'spring', 'laravel', 'rails', 'asp\\.net', 'flutter', 'react native'
    ],
    'database': [
      'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'cassandra',
      'dynamodb', 'oracle', 'sql server', 'sqlite', 'mariadb', 'neo4j'
    ],
    'cloud': [
      'aws', 'azure', 'gcp', 'google cloud', 'heroku', 'digitalocean', 'vercel',
      'netlify', 'cloudflare', 'firebase', 'supabase'
    ],
    'tool': [
      'git', 'docker', 'kubernetes', 'jenkins', 'terraform', 'ansible', 'webpack',
      'vite', 'babel', 'eslint', 'prettier', 'jest', 'cypress', 'selenium',
      'postman', 'figma', 'jira', 'confluence'
    ],
    'ai-ml': [
      'tensorflow', 'pytorch', 'scikit-learn', 'keras', 'pandas', 'numpy',
      'machine learning', 'deep learning', 'nlp', 'computer vision', 'llm',
      'transformers', 'hugging face', 'openai', 'langchain'
    ],
    'other': []
  };

  const foundSkills: Array<{name: string; category: SkillCategory}> = [];
  const lowerText = text.toLowerCase();

  for (const [category, patterns] of Object.entries(skillPatterns)) {
    for (const pattern of patterns) {
      const regex = new RegExp(`\\b${pattern}\\b`, 'i');
      if (regex.test(lowerText)) {
        const match = text.match(regex);
        if (match) {
          foundSkills.push({
            name: match[0],
            category: category as SkillCategory
          });
        }
      }
    }
  }

  // Remove duplicates
  const unique = foundSkills.reduce((acc, skill) => {
    if (!acc.find(s => s.name.toLowerCase() === skill.name.toLowerCase())) {
      acc.push(skill);
    }
    return acc;
  }, [] as Array<{name: string; category: SkillCategory}>);

  return unique;
}

export function clearProfile(): void {
  try {
    localStorage.removeItem(PROFILE_KEY);
  } catch (error) {
    console.error('Failed to clear profile:', error);
    throw new Error('Failed to clear profile');
  }
}
