import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-newsify-border bg-newsify-dark mt-auto">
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
                <Link to="/saved" className="text-sm text-gray-400 hover:text-white transition-colors">
                  Saved Stories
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
  );
}
