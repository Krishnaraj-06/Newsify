import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Discover from './pages/Discover';
import ArticleAnalysis from './pages/ArticleAnalysis';
import Search from './pages/Search';
import Saved from './pages/Saved';
import History from './pages/History';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import ContentPolicy from './pages/ContentPolicy';
import AIPolicy from './pages/AIPolicy';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/article/:id" element={<ArticleAnalysis />} />
        <Route path="/search" element={<Search />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/history" element={<History />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/content-policy" element={<ContentPolicy />} />
        <Route path="/ai-policy" element={<AIPolicy />} />
      </Routes>
    </Router>
  );
}

export default App;
