# NEWSIFY - NLP CODE EXAMPLES (Viva Demo Ke Liye) 💻

## 🎯 Live Demo Flow

### Example 1: Article Analysis

**Input Article:**
```
Title: "Google Announces Breakthrough in Quantum Computing"
Excerpt: "Google's latest quantum processor shows significant improvements 
         in error correction, raising hopes for practical quantum applications."
Source: TechCrunch
Category: Technology
```

**Processing:**

#### Step 1: Text Preprocessing
```typescript
const text = "google announces breakthrough in quantum computing. google's latest quantum processor shows significant improvements in error correction, raising hopes for practical quantum applications."
```

#### Step 2: Entity Extraction
```typescript
// Found in text:
entities = [
  { name: "Google", type: "organization", relevance: 0.85 },
  { name: "Quantum Computing", type: "other", relevance: 0.9 }
]
```

#### Step 3: Sentiment Analysis
```typescript
// Positive words found: "breakthrough" (1), "improvements" (1)
// Negative words found: none
positiveCount = 2
negativeCount = 0
sentiment = "positive"
```

#### Step 4: Topic Classification
```typescript
// Keywords detected:
// - "quantum" → Quantum Computing
// - "google" → (adds company but not topic)
topics = ["Technology", "Quantum Computing"]
```

#### Step 5: Summary Generation
```typescript
summary = "This technology story from TechCrunch announces significant 
           developments in the technology sector. Google's latest quantum 
           processor shows significant improvements in error correction, 
           raising hopes for practical quantum applications. As reported 
           by TechCrunch (credibility: high), this information should be 
           evaluated within the broader context of industry developments..."
```

#### Step 6: Claim Extraction
```typescript
claims = [
  {
    text: "Google Announces Breakthrough in Quantum Computing",
    claimType: "fact",
    confidence: "medium",
    evidence: [
      {
        text: "Primary source: TechCrunch",
        source: "TechCrunch",
        supportLevel: "supports"
      }
    ]
  }
]
```

**Final Output:**
```json
{
  "summary": "This technology story from TechCrunch announces...",
  "sentiment": "positive",
  "entities": [
    { "name": "Google", "type": "organization", "relevance": 0.85 },
    { "name": "Quantum Computing", "type": "other", "relevance": 0.9 }
  ],
  "topics": ["Technology", "Quantum Computing"],
  "keyClaims": [/* ... */],
  "whyItMatters": "This story is significant because...",
  "uncertainty": [/* ... */]
}
```

---

### Example 2: Resume Skill Extraction

**Input Resume:**
```
JOHN DOE
Software Engineer

SKILLS:
- Programming: JavaScript, TypeScript, Python, Java
- Frontend: React, Next.js, Tailwind CSS
- Backend: Node.js, Express, Django
- Cloud: AWS, Docker, Kubernetes
- Databases: MongoDB, PostgreSQL

EXPERIENCE:
Built scalable web applications using React and Node.js.
Deployed microservices on AWS using Docker containers.
Implemented ML models using Python and TensorFlow.
```

**Processing:**

```typescript
function extractSkillsFromResume(resumeText: string): string[] {
  const text = resumeText.toLowerCase();
  const skills = new Set<string>();
  
  // Programming Languages Check
  const languages = ['javascript', 'typescript', 'python', 'java'];
  for (const lang of languages) {
    if (text.includes(lang)) {
      skills.add(capitalize(lang));
    }
  }
  // Found: JavaScript ✓, TypeScript ✓, Python ✓, Java ✓
  
  // Frameworks Check
  const frameworks = ['react', 'next.js', 'django', 'express'];
  for (const fw of frameworks) {
    if (text.includes(fw)) {
      skills.add(capitalize(fw));
    }
  }
  // Found: React ✓, Next.js ✓, Django ✓, Express ✓
  
  // Cloud Check
  const cloud = ['aws', 'docker', 'kubernetes'];
  for (const c of cloud) {
    if (text.includes(c)) {
      skills.add(c.toUpperCase());
    }
  }
  // Found: AWS ✓, Docker ✓, Kubernetes ✓
  
  // Database Check
  const databases = ['mongodb', 'postgresql'];
  for (const db of databases) {
    if (text.includes(db)) {
      skills.add(capitalize(db));
    }
  }
  // Found: MongoDB ✓, PostgreSQL ✓
  
  return Array.from(skills);
}
```

**Output:**
```javascript
[
  "JavaScript", "TypeScript", "Python", "Java",
  "React", "Next.js", "Django", "Express",
  "AWS", "Docker", "Kubernetes",
  "MongoDB", "PostgreSQL",
  "Node.js", "TensorFlow", "Tailwind CSS"
]
```

---

### Example 3: Personalized Relevance Analysis

**User Profile:**
```json
{
  "skills": ["React", "JavaScript", "Node.js"],
  "interests": ["Web Development", "Frontend"],
  "experienceLevel": "intermediate"
}
```

**Article:**
```
Title: "React 19 Introduces Revolutionary Server Components"
Excerpt: "The new React update brings server-side rendering improvements
         and better TypeScript integration."
```

**Processing:**

```typescript
function analyzeArticleRelevance(
  article: NewsArticle,
  userSkills: string[]
): PersonalRelevance {
  
  const text = "react 19 introduces revolutionary server components. 
                the new react update brings server-side rendering improvements 
                and better typescript integration.";
  
  const userSkillsLower = ["react", "javascript", "node.js"];
  
  // Step 1: Find Direct Matches
  const matches = [];
  for (const skill of userSkillsLower) {
    if (text.includes(skill)) {
      matches.push(skill);
    }
  }
  // matches = ["react"] ✓
  
  // Step 2: Find Related Technologies
  const skillRelations = {
    'react': ['javascript', 'typescript', 'frontend', 'jsx'],
    'javascript': ['typescript', 'node.js', 'frontend'],
    'node.js': ['express', 'backend', 'javascript']
  };
  
  const relatedTechs = [];
  for (const match of matches) {
    const related = skillRelations[match] || [];
    for (const tech of related) {
      if (text.includes(tech)) {
        relatedTechs.push(tech);
      }
    }
  }
  // relatedTechs = ["typescript", "frontend"] ✓
  
  // Step 3: Calculate Relevance Score
  const relevanceScore = Math.min(matches.length * 0.3, 1.0);
  // relevanceScore = 1 * 0.3 = 0.3 (30%)
  
  // But wait! Found related techs, boost score
  const boostedScore = Math.min(
    relevanceScore + (relatedTechs.length * 0.15),
    1.0
  );
  // boostedScore = 0.3 + (2 * 0.15) = 0.6 (60%)
  
  return {
    relevanceScore: 0.6,
    matchedSkills: ["React"],
    relatedTechnologies: ["TypeScript", "Frontend"],
    whyRelevant: "This article directly relates to your React skills..."
  };
}
```

**Output:**
```json
{
  "relevanceScore": 0.6,
  "matchedSkills": ["React"],
  "relatedTechnologies": ["TypeScript", "Frontend"],
  "whyRelevant": "This article directly relates to your React skills. 
                  The discussion of server components and TypeScript 
                  integration is relevant to modern frontend development.",
  "impact": "High - This affects your primary tech stack"
}
```

---

### Example 4: Skill Gap Analysis

**User Skills:**
```javascript
["Python", "JavaScript", "React"]
```

**Article Topics:**
```javascript
["Artificial Intelligence", "Machine Learning", "Cloud Computing"]
```

**Processing:**

```typescript
function analyzeSkillGaps(
  articleTopics: string[],
  userSkills: string[]
): SkillGap[] {
  
  const gaps: SkillGap[] = [];
  const userSkillsLower = ["python", "javascript", "react"];
  
  // Topic → Required Skills Mapping
  const topicSkillMap = {
    'Artificial Intelligence': ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning'],
    'Machine Learning': ['Python', 'NumPy', 'Pandas', 'Scikit-learn'],
    'Cloud Computing': ['AWS', 'Azure', 'Docker', 'Kubernetes']
  };
  
  // Check each topic
  for (const topic of articleTopics) {
    const requiredSkills = topicSkillMap[topic] || [];
    
    // Find missing skills
    const missing = [];
    for (const skill of requiredSkills) {
      const hasSkill = userSkillsLower.some(userSkill =>
        userSkill.includes(skill.toLowerCase())
      );
      
      if (!hasSkill) {
        missing.push(skill);
      }
    }
    
    if (missing.length > 0) {
      gaps.push({
        topic: topic,
        missingSkills: missing,
        priority: 'medium',
        reason: `This article discusses ${topic}, which requires these skills`
      });
    }
  }
  
  return gaps;
}
```

**Step-by-Step:**

**Topic 1: Artificial Intelligence**
```
Required: [Python, TensorFlow, PyTorch, Machine Learning]
User Has: [Python ✓]
Missing: [TensorFlow ✗, PyTorch ✗, Machine Learning ✗]
```

**Topic 2: Machine Learning**
```
Required: [Python, NumPy, Pandas, Scikit-learn]
User Has: [Python ✓]
Missing: [NumPy ✗, Pandas ✗, Scikit-learn ✗]
```

**Topic 3: Cloud Computing**
```
Required: [AWS, Azure, Docker, Kubernetes]
User Has: []
Missing: [AWS ✗, Azure ✗, Docker ✗, Kubernetes ✗]
```

**Output:**
```json
[
  {
    "topic": "Artificial Intelligence",
    "missingSkills": ["TensorFlow", "PyTorch", "Machine Learning"],
    "priority": "medium",
    "reason": "This article discusses Artificial Intelligence, which requires these skills"
  },
  {
    "topic": "Machine Learning",
    "missingSkills": ["NumPy", "Pandas", "Scikit-learn"],
    "priority": "medium",
    "reason": "This article discusses Machine Learning, which requires these skills"
  },
  {
    "topic": "Cloud Computing",
    "missingSkills": ["AWS", "Azure", "Docker", "Kubernetes"],
    "priority": "high",
    "reason": "This article discusses Cloud Computing, which requires these skills"
  }
]
```

---

### Example 5: Learning Recommendations

**Based on Skill Gaps Above:**

```typescript
function generateLearningRecommendations(gaps: SkillGap[]): LearningRecommendation[] {
  const recommendations: LearningRecommendation[] = [];
  
  // Prioritize gaps
  for (const gap of gaps) {
    for (const skill of gap.missingSkills) {
      recommendations.push({
        skill: skill,
        reason: `Relevant to ${gap.topic} mentioned in this article`,
        priority: gap.priority,
        resources: getResourcesForSkill(skill)
      });
    }
  }
  
  // Remove duplicates and rank by priority
  return recommendations;
}
```

**Output:**
```json
[
  {
    "skill": "TensorFlow",
    "reason": "Relevant to Artificial Intelligence mentioned in this article",
    "priority": "medium",
    "resources": [
      "Official TensorFlow Documentation",
      "TensorFlow for Beginners Course"
    ]
  },
  {
    "skill": "AWS",
    "reason": "Relevant to Cloud Computing mentioned in this article",
    "priority": "high",
    "resources": [
      "AWS Free Tier",
      "AWS Certified Solutions Architect"
    ]
  },
  {
    "skill": "Docker",
    "reason": "Relevant to Cloud Computing mentioned in this article",
    "priority": "high",
    "resources": [
      "Docker Official Documentation",
      "Docker Mastery Course"
    ]
  }
]
```

---

## 🔍 DEBUGGING EXAMPLE

**Problem:** Article ka sentiment galat detect ho raha hai

**Article:** "Security Breach Exposes Million Users but Company Responds Quickly"

**Wrong Output:** `sentiment = "positive"`

**Debug Process:**

```typescript
// Step 1: Check text preprocessing
const text = "security breach exposes million users but company responds quickly";
console.log(text); // ✓ Lowercase correct

// Step 2: Check keyword detection
const positiveWords = ['breakthrough', 'success', 'growth', 'improves', 'quickly'];
const negativeWords = ['threat', 'concern', 'breach', 'risk', 'exposes'];

let positiveCount = 0;
let negativeCount = 0;

for (const word of positiveWords) {
  if (text.includes(word)) {
    console.log(`Found positive: ${word}`);
    positiveCount++;
  }
}
// Output: "Found positive: quickly"
// positiveCount = 1

for (const word of negativeWords) {
  if (text.includes(word)) {
    console.log(`Found negative: ${word}`);
    negativeCount++;
  }
}
// Output: "Found negative: breach"
// Output: "Found negative: exposes"
// negativeCount = 2

// Step 3: Determine sentiment
if (positiveCount > 0 && negativeCount > 0) {
  return 'mixed'; // ✓ Correct!
}
```

**Correct Output:** `sentiment = "mixed"`

---

## 💡 COMPLEXITY ANALYSIS (Viva Question)

### Time Complexity:

**Entity Extraction:**
```
O(n × m) where:
n = length of text
m = number of entities to check (19 companies + 7 technologies = 26)
= O(26n) ≈ O(n)
```

**Sentiment Analysis:**
```
O(n × (p + q)) where:
n = length of text
p = positive keywords (10)
q = negative keywords (10)
= O(20n) ≈ O(n)
```

**Topic Classification:**
```
O(n × t) where:
n = length of text
t = number of topics (14)
= O(14n) ≈ O(n)
```

**Overall Analysis:**
```
O(n) - Linear time complexity
Very fast for typical article lengths (200-500 words)
```

### Space Complexity:

```
O(k) where k = number of results
- entities: max 8
- topics: max 8
- claims: max 3
Total ≈ O(1) constant space
```

---

## 🎯 VIVA DEMO SCRIPT

**Professor:** "Show me how sentiment analysis works"

**You:** 
```
1. Open analysisService.ts line 137
2. Explain: "We use lexicon-based approach"
3. Show positive keywords array
4. Show negative keywords array
5. Show counting logic
6. Show decision logic
7. Give example: "breakthrough" → positive
```

**Professor:** "How do you extract skills from resume?"

**You:**
```
1. Open profileService.ts
2. Explain: "Dictionary-based information extraction"
3. Show languages array
4. Show frameworks array
5. Show matching logic with .includes()
6. Give example: "I know React" → extracts "React"
7. Mention: "User can edit before saving"
```

**Professor:** "What if ML models use karni ho?"

**You:**
```
"Currently we use rule-based for:
- Speed (instant results)
- Privacy (client-side)
- Transparency (explainable)

Production me we can add:
- BERT for NER
- Transformer for sentiment
- GPT for summarization

Backend API banani padegi
But architecture already modular hai
Easy to extend"
```

---

## ✅ FINAL CHECKLIST

Demo ke liye ready:

- [ ] analysisService.ts khol ke dikha sako
- [ ] Sentiment function explain kar sako
- [ ] Entity extraction demo de sako
- [ ] Resume extraction show kar sako
- [ ] Relevance matching samjha sako
- [ ] Time complexity bata sako
- [ ] ML vs Rule-based justify kar sako

ALL THE BEST! 🚀🎯
