# Newsify

AI-Powered News Intelligence Platform

## Phase 2 Complete ✅

Live news integration, premium dashboard, and production-ready frontend.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create .env file with your NewsAPI key
echo "VITE_NEWS_API_KEY=your_key_here" > .env

# 3. Start development server
npm run dev
```

Get your free API key at: **https://newsapi.org/**

## Features

### Live News
- Real-time headlines from 50+ sources
- Search across thousands of articles
- Category filtering
- Source credibility indicators

### Premium Dashboard
- Editorial-style layouts
- Featured stories section
- Latest news grid
- Recently analyzed articles
- Saved stories access

### User Features
- Save articles for later
- Analysis history tracking
- Debounced search
- Responsive design

### Article Analysis (Demo)
- AI-powered analysis interface
- Claims and evidence
- Sentiment and entities
- *Full AI integration in Phase 3*

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- NewsAPI
- LocalStorage

## Development

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview build
```

## API Setup

**NewsAPI Free Tier:**
- 100 requests/day
- Get key at newsapi.org

**Environment Variable:**
```
VITE_NEWS_API_KEY=your_api_key
```

## Troubleshooting

**No articles loading?**
- Check `.env` file exists
- Verify API key is valid
- Restart dev server

**Rate limit error?**
- Free tier: 100 requests/day
- Wait or upgrade plan

See `PHASE2_SETUP.md` for detailed guide.

## Project Status

✅ **Phase 1** - Frontend foundation  
✅ **Phase 2** - Live news integration  
🔜 **Phase 3** - Full AI analysis

## Security Note

⚠️ API key is client-side (development only)

For production, use backend proxy.

---

**Start exploring live news with Newsify**
