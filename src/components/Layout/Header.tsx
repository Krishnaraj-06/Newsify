import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="border-b border-newsify-border bg-newsify-black/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
            <div className="w-8 h-8 bg-newsify-violet flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="font-serif text-xl font-bold">Newsify</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/discover"
              className={`text-sm font-medium transition-colors ${
                isActive('/discover')
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Discover
            </Link>
            <Link
              to="/search"
              className={`text-sm font-medium transition-colors ${
                isActive('/search')
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Search
            </Link>
            <Link
              to="/profile"
              className={`text-sm font-medium transition-colors ${
                isActive('/profile')
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Profile
            </Link>
            <Link
              to="/saved"
              className={`text-sm font-medium transition-colors ${
                isActive('/saved')
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Saved
            </Link>
            <Link
              to="/history"
              className={`text-sm font-medium transition-colors ${
                isActive('/history')
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              History
            </Link>
            <Link
              to="/settings"
              className={`text-sm font-medium transition-colors ${
                isActive('/settings')
                  ? 'text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Settings
            </Link>
          </nav>

          <button 
            className="md:hidden text-gray-400 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-newsify-border">
            <div className="flex flex-col space-y-4">
              <Link
                to="/discover"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive('/discover')
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Discover
              </Link>
              <Link
                to="/search"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive('/search')
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Search
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive('/profile')
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Profile
              </Link>
              <Link
                to="/saved"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive('/saved')
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Saved
              </Link>
              <Link
                to="/history"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive('/history')
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                History
              </Link>
              <Link
                to="/settings"
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-medium transition-colors ${
                  isActive('/settings')
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Settings
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
