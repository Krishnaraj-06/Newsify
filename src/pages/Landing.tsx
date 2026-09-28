import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Landing() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-newsify-black">
      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-newsify-violet/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-newsify-purple/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className={`max-w-4xl mx-auto text-center relative z-10 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="mb-8 inline-flex items-center space-x-3 animate-fade-in">
            <div className="w-16 h-16 bg-newsify-violet flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
              <span className="text-white font-bold text-4xl">N</span>
            </div>
            <h1 className="font-serif text-7xl font-bold bg-gradient-to-r from-white via-newsify-violet to-white bg-clip-text text-transparent">
              Newsify
            </h1>
          </div>

          <p className={`text-3xl text-gray-300 mb-4 text-balance transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            AI-Powered News Intelligence
          </p>

          <p className={`text-lg text-gray-400 mb-12 max-w-2xl mx-auto text-balance leading-relaxed transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Understand news beyond the headline. Analyze claims, evaluate evidence, 
            and discover how tech developments connect to <span className="text-newsify-violet font-semibold">your skills</span> and career.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <Link
              to="/discover"
              className="group w-full sm:w-auto px-8 py-4 bg-newsify-violet hover:bg-newsify-purple transition-all duration-300 text-white font-medium relative overflow-hidden"
            >
              <span className="relative z-10">Explore News</span>
              <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>
            <Link
              to="/profile"
              className="group w-full sm:w-auto px-8 py-4 border-2 border-newsify-border hover:border-newsify-violet transition-all duration-300 text-white font-medium relative overflow-hidden"
            >
              <span className="relative z-10">Create Profile</span>
              <div className="absolute inset-0 bg-newsify-violet/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>
          </div>

          {/* Stats */}
          <div className={`mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="text-center group cursor-default">
              <div className="text-3xl font-bold text-newsify-violet mb-2 group-hover:scale-110 transition-transform duration-300">Live</div>
              <div className="text-sm text-gray-500">Real-time News</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl font-bold text-newsify-violet mb-2 group-hover:scale-110 transition-transform duration-300">AI</div>
              <div className="text-sm text-gray-500">Powered Analysis</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl font-bold text-newsify-violet mb-2 group-hover:scale-110 transition-transform duration-300">You</div>
              <div className="text-sm text-gray-500">Personalized</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="border-t border-newsify-border bg-newsify-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4">Intelligent News Analysis</h2>
            <p className="text-gray-400 text-lg">Three layers of understanding</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="group hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-newsify-violet/10 border border-newsify-violet/20 flex items-center justify-center mb-4 group-hover:bg-newsify-violet/20 transition-colors duration-300">
                <svg className="w-6 h-6 text-newsify-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">Claim Analysis</h3>
              <p className="text-gray-400">
                Identify key claims, examine supporting evidence, and understand the difference between facts, predictions, and opinions.
              </p>
            </div>

            <div className="group hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-newsify-violet/10 border border-newsify-violet/20 flex items-center justify-center mb-4 group-hover:bg-newsify-violet/20 transition-colors duration-300">
                <svg className="w-6 h-6 text-newsify-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">Source Context</h3>
              <p className="text-gray-400">
                Evaluate source credibility, understand publication history, and compare coverage across different outlets.
              </p>
            </div>

            <div className="group hover:transform hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 bg-newsify-violet/10 border border-newsify-violet/20 flex items-center justify-center mb-4 group-hover:bg-newsify-violet/20 transition-colors duration-300">
                <svg className="w-6 h-6 text-newsify-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-bold mb-2">Personal Relevance</h3>
              <p className="text-gray-400">
                See how developments relate to your skills, identify knowledge gaps, and get contextual learning recommendations.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Intelligence Section */}
      <div className="border-t border-newsify-border bg-newsify-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-6">
                What does this mean <span className="text-newsify-violet">for me?</span>
              </h2>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                Newsify doesn't just tell you what's happening in technology. 
                It analyzes how developments connect to your actual skills and career path.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-newsify-violet mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Track your technical skills and interests</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-newsify-violet mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">See which developments affect your stack</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-newsify-violet mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Identify skill gaps as they emerge</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg className="w-6 h-6 text-newsify-violet mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-300">Get evidence-based learning recommendations</span>
                </li>
              </ul>
            </div>

            <div className="relative">
              <div className="border border-newsify-border bg-newsify-dark p-8">
                <div className="mb-6">
                  <div className="text-xs text-newsify-violet uppercase tracking-wider mb-2">Your Profile</div>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-newsify-violet/10 border border-newsify-violet/20 text-sm">React</span>
                    <span className="px-3 py-1 bg-newsify-violet/10 border border-newsify-violet/20 text-sm">Node.js</span>
                    <span className="px-3 py-1 bg-newsify-violet/10 border border-newsify-violet/20 text-sm">PostgreSQL</span>
                  </div>
                </div>
                <div className="border-t border-newsify-border pt-6">
                  <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">Why This Matters to You</div>
                  <p className="text-sm text-gray-300 mb-4">
                    This development relates to your skills in React and Node.js. Consider exploring this technology.
                  </p>
                  <div className="inline-block px-4 py-2 bg-newsify-violet/20 border border-newsify-violet/30 text-sm">
                    <span className="text-newsify-violet font-medium">●</span> High Relevance
                  </div>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-newsify-violet/20 to-newsify-purple/20 blur-xl -z-10 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="border-t border-newsify-border bg-newsify-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h2 className="font-serif text-4xl font-bold mb-4">
            Ready to Transform How You Follow Tech?
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Start with your profile and discover personalized tech intelligence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/profile"
              className="group w-full sm:w-auto px-8 py-4 bg-newsify-violet hover:bg-newsify-purple transition-all duration-300 text-white font-medium relative overflow-hidden"
            >
              <span className="relative z-10">Create Your Profile</span>
              <div className="absolute inset-0 bg-white/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>
            <Link
              to="/discover"
              className="group w-full sm:w-auto px-8 py-4 border-2 border-newsify-border hover:border-newsify-violet transition-all duration-300 text-white font-medium"
            >
              Browse News First
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-newsify-border bg-newsify-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-newsify-violet flex items-center justify-center">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
                <span className="font-serif text-xl font-bold">Newsify</span>
              </div>
              <p className="text-sm text-gray-400">
                AI-powered news intelligence platform
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/discover" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Discover
                  </Link>
                </li>
                <li>
                  <Link to="/search" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Search
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/ai-policy" className="text-sm text-gray-400 hover:text-white transition-colors">
                    AI Use Policy
                  </Link>
                </li>
                <li>
                  <Link to="/content-policy" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Content Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/privacy" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-sm text-gray-400 hover:text-white transition-colors">
                    Terms of Use
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-newsify-border">
            <p className="text-sm text-gray-400 text-center">
              © 2026 Newsify. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
