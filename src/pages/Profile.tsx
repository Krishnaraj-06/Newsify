import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import { 
  getUserProfile, 
  saveUserProfile, 
  addSkill, 
  removeSkill,
  extractSkillsFromText 
} from '../services/profileService';
import { UserProfile, Skill, SkillCategory, SkillLevel } from '../types';

export default function Profile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showAddSkill, setShowAddSkill] = useState(false);
  const [showResumeUpload, setShowResumeUpload] = useState(false);
  
  // Form states
  const [role, setRole] = useState('');
  const [careerGoal, setCareerGoal] = useState('');
  const [experienceLevel, setExperienceLevel] = useState<UserProfile['experienceLevel']>('mid');
  const [interests, setInterests] = useState('');
  
  // Add skill form
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState<SkillCategory>('programming-language');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>('intermediate');
  
  // Resume upload
  const [extractedSkills, setExtractedSkills] = useState<Array<{name: string; category: SkillCategory}>>([]);
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = () => {
    const p = getUserProfile();
    setProfile(p);
    if (p) {
      setRole(p.role || '');
      setCareerGoal(p.careerGoal || '');
      setExperienceLevel(p.experienceLevel || 'mid');
      setInterests(p.interests.join(', '));
    }
  };

  const handleSaveProfile = () => {
    saveUserProfile({
      role: role.trim() || undefined,
      careerGoal: careerGoal.trim() || undefined,
      experienceLevel,
      interests: interests.split(',').map(i => i.trim()).filter(Boolean),
    });
    loadProfile();
    setIsEditing(false);
  };

  const handleAddSkill = () => {
    if (!newSkillName.trim()) return;
    
    addSkill({
      name: newSkillName.trim(),
      category: newSkillCategory,
      level: newSkillLevel,
    });
    
    setNewSkillName('');
    setShowAddSkill(false);
    loadProfile();
  };

  const handleRemoveSkill = (skillId: string) => {
    if (confirm('Remove this skill from your profile?')) {
      removeSkill(skillId);
      loadProfile();
    }
  };

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const skills = extractSkillsFromText(text);
      setExtractedSkills(skills);
      setSelectedSkills(new Set(skills.map(s => s.name)));
    };
    reader.readAsText(file);
  };

  const handleImportSkills = () => {
    extractedSkills.forEach(skill => {
      if (selectedSkills.has(skill.name)) {
        addSkill({
          name: skill.name,
          category: skill.category,
          level: 'intermediate',
        });
      }
    });
    
    setExtractedSkills([]);
    setSelectedSkills(new Set());
    setShowResumeUpload(false);
    loadProfile();
  };

  const skillCategoryLabels: Record<SkillCategory, string> = {
    'programming-language': 'Programming Language',
    'framework': 'Framework',
    'database': 'Database',
    'cloud': 'Cloud',
    'tool': 'Tool',
    'ai-ml': 'AI/ML',
    'other': 'Other'
  };

  const groupedSkills = profile?.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<SkillCategory, Skill[]>);

  if (!profile) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center py-16 border border-newsify-border bg-newsify-dark">
            <h2 className="font-serif text-2xl font-bold mb-4">Create Your Tech Profile</h2>
            <p className="text-gray-400 mb-8">
              Tell us about your skills and interests to get personalized tech intelligence.
            </p>
            <button
              onClick={() => {
                saveUserProfile({});
                loadProfile();
                setIsEditing(true);
              }}
              className="px-8 py-3 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white font-medium"
            >
              Get Started
            </button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-4xl font-bold mb-2">My Tech Profile</h1>
            <p className="text-gray-400">Your skills and interests for personalized news intelligence</p>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 border border-newsify-border hover:border-newsify-violet transition-colors text-white"
          >
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>

        {/* Profile Info */}
        <div className="mb-8 border border-newsify-border bg-newsify-dark p-6">
          <h2 className="font-serif text-xl font-bold mb-4">Profile Information</h2>
          
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g., Full Stack Developer, Data Scientist"
                  className="w-full px-4 py-2 bg-newsify-black border border-newsify-border focus:border-newsify-violet focus:outline-none text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Experience Level</label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value as UserProfile['experienceLevel'])}
                  className="w-full px-4 py-2 bg-newsify-black border border-newsify-border focus:border-newsify-violet focus:outline-none text-white"
                >
                  <option value="entry">Entry Level</option>
                  <option value="mid">Mid Level</option>
                  <option value="senior">Senior</option>
                  <option value="lead">Lead</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Career Goal</label>
                <textarea
                  value={careerGoal}
                  onChange={(e) => setCareerGoal(e.target.value)}
                  placeholder="What are you working towards?"
                  rows={3}
                  className="w-full px-4 py-2 bg-newsify-black border border-newsify-border focus:border-newsify-violet focus:outline-none text-white resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Interests (comma-separated)</label>
                <input
                  type="text"
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                  placeholder="AI, Cloud Computing, Web Development"
                  className="w-full px-4 py-2 bg-newsify-black border border-newsify-border focus:border-newsify-violet focus:outline-none text-white"
                />
              </div>

              <button
                onClick={handleSaveProfile}
                className="px-6 py-2 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white font-medium"
              >
                Save Changes
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {profile.role && (
                <div>
                  <span className="text-sm text-gray-500">Role:</span>
                  <p className="text-white">{profile.role}</p>
                </div>
              )}
              {profile.experienceLevel && (
                <div>
                  <span className="text-sm text-gray-500">Experience:</span>
                  <p className="text-white capitalize">{profile.experienceLevel} Level</p>
                </div>
              )}
              {profile.careerGoal && (
                <div>
                  <span className="text-sm text-gray-500">Career Goal:</span>
                  <p className="text-white">{profile.careerGoal}</p>
                </div>
              )}
              {profile.interests.length > 0 && (
                <div>
                  <span className="text-sm text-gray-500">Interests:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.interests.map((interest, i) => (
                      <span key={i} className="px-3 py-1 bg-newsify-black border border-newsify-border text-sm">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Skills Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-2xl font-bold">Skills</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setShowResumeUpload(!showResumeUpload)}
                className="px-4 py-2 border border-newsify-border hover:border-newsify-violet transition-colors text-sm"
              >
                Import from Resume
              </button>
              <button
                onClick={() => setShowAddSkill(!showAddSkill)}
                className="px-4 py-2 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white"
              >
                Add Skill
              </button>
            </div>
          </div>

          {/* Resume Upload */}
          {showResumeUpload && (
            <div className="mb-6 border border-newsify-violet/30 bg-newsify-violet/5 p-6">
              <h3 className="font-medium mb-4">Upload Resume</h3>
              <input
                type="file"
                accept=".txt,.pdf,.doc,.docx"
                onChange={handleResumeUpload}
                className="mb-4 text-sm text-gray-400"
              />
              
              {extractedSkills.length > 0 && (
                <div>
                  <p className="text-sm text-gray-400 mb-3">
                    Select skills to add to your profile:
                  </p>
                  <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
                    {extractedSkills.map((skill, i) => (
                      <label key={i} className="flex items-center space-x-2 text-sm">
                        <input
                          type="checkbox"
                          checked={selectedSkills.has(skill.name)}
                          onChange={(e) => {
                            const newSelected = new Set(selectedSkills);
                            if (e.target.checked) {
                              newSelected.add(skill.name);
                            } else {
                              newSelected.delete(skill.name);
                            }
                            setSelectedSkills(newSelected);
                          }}
                        />
                        <span>{skill.name}</span>
                        <span className="text-gray-500">({skillCategoryLabels[skill.category]})</span>
                      </label>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleImportSkills}
                      className="px-4 py-2 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white text-sm"
                    >
                      Import Selected
                    </button>
                    <button
                      onClick={() => {
                        setExtractedSkills([]);
                        setSelectedSkills(new Set());
                        setShowResumeUpload(false);
                      }}
                      className="px-4 py-2 border border-newsify-border hover:border-newsify-violet transition-colors text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Add Skill Form */}
          {showAddSkill && (
            <div className="mb-6 border border-newsify-border bg-newsify-dark p-6">
              <h3 className="font-medium mb-4">Add New Skill</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm mb-2">Skill Name</label>
                  <input
                    type="text"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    placeholder="e.g., React"
                    className="w-full px-3 py-2 bg-newsify-black border border-newsify-border focus:border-newsify-violet focus:outline-none text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Category</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value as SkillCategory)}
                    className="w-full px-3 py-2 bg-newsify-black border border-newsify-border focus:border-newsify-violet focus:outline-none text-white text-sm"
                  >
                    {Object.entries(skillCategoryLabels).map(([value, label]) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm mb-2">Level</label>
                  <select
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(e.target.value as SkillLevel)}
                    className="w-full px-3 py-2 bg-newsify-black border border-newsify-border focus:border-newsify-violet focus:outline-none text-white text-sm"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={handleAddSkill}
                  className="px-4 py-2 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white text-sm"
                >
                  Add Skill
                </button>
                <button
                  onClick={() => {
                    setShowAddSkill(false);
                    setNewSkillName('');
                  }}
                  className="px-4 py-2 border border-newsify-border hover:border-newsify-violet transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Skills Display */}
          {profile.skills.length > 0 ? (
            <div className="space-y-6">
              {Object.entries(skillCategoryLabels).map(([category, label]) => {
                const categorySkills = groupedSkills?.[category as SkillCategory] || [];
                if (categorySkills.length === 0) return null;

                return (
                  <div key={category}>
                    <h3 className="text-sm font-medium text-gray-400 mb-3">{label}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {categorySkills.map(skill => (
                        <div key={skill.id} className="border border-newsify-border bg-newsify-dark p-4 flex items-center justify-between">
                          <div>
                            <p className="font-medium">{skill.name}</p>
                            <p className="text-sm text-gray-500 capitalize">{skill.level}</p>
                          </div>
                          <button
                            onClick={() => handleRemoveSkill(skill.id)}
                            className="text-red-400 hover:text-red-300 transition-colors text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 border border-newsify-border bg-newsify-dark">
              <p className="text-gray-400 mb-4">No skills added yet</p>
              <p className="text-sm text-gray-500">Add skills to get personalized recommendations</p>
            </div>
          )}
        </div>

        {/* CTA */}
        {profile.skills.length > 0 && (
          <div className="border border-newsify-violet/30 bg-newsify-violet/5 p-6">
            <h3 className="font-medium mb-2">Profile Complete</h3>
            <p className="text-sm text-gray-400 mb-4">
              Your profile is ready. Explore tech news to see personalized relevance and recommendations.
            </p>
            <Link
              to="/discover"
              className="inline-block px-6 py-2 bg-newsify-violet hover:bg-newsify-purple transition-colors text-white"
            >
              Explore News
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
