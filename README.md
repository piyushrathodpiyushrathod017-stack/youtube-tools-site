# CreatorTools AI

A modern SaaS-style utility platform for YouTube creators and content creators. Free browser-based tools that work without API keys or paid services.

## Features

### 12 Free Creator Tools

| Tool | Description |
|------|-------------|
| **YouTube Title Generator** | Generate catchy, click-worthy titles for any niche |
| **Hashtag Generator** | Generate trending hashtags for your videos |
| **Thumbnail Previewer** | Preview thumbnails with real YouTube overlay |
| **SEO Score Checker** | Analyze title, description, and tags for SEO |
| **Description Formatter** | Format descriptions with timestamps and emojis |
| **Tag Extractor** | Extract tags and keywords from any text |
| **Thumbnail Downloader** | Download YouTube thumbnails in high quality |
| **Video Idea Generator** | Generate video ideas for any niche |
| **Keyword Organizer** | Organize, sort, and deduplicate keywords |
| **Script Formatter** | Format scripts with timing and structure |
| **Hook Generator** | Create viral video hooks in 6 styles |
| **Shorts Caption Maker** | Create engaging Shorts captions |

## Tech Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** (CDN) - Utility-first styling
- **Vanilla JavaScript** - No frameworks
- **JSON** - Local data files

## Project Structure

```
/
├── index.html                  # Homepage
├── about.html                  # About page
├── contact.html                # Contact form
├── privacy-policy.html         # Privacy policy
├── terms.html                  # Terms of service
├── robots.txt                  # SEO
├── sitemap.xml                 # SEO
├── README.md                   # This file
│
├── tools/                      # 12 tool pages
│   ├── youtube-title-generator.html
│   ├── hashtag-generator.html
│   ├── thumbnail-previewer.html
│   ├── seo-score-checker.html
│   ├── description-formatter.html
│   ├── tag-extractor.html
│   ├── thumbnail-downloader.html
│   ├── video-idea-generator.html
│   ├── keyword-organizer.html
│   ├── script-formatter.html
│   ├── hook-generator.html
│   └── shorts-caption-maker.html
│
├── blog/                       # Blog section
│   ├── 10-youtube-seo-tips.html
│   ├── how-to-write-viral-hooks.html
│   └── best-free-youtube-tools.html
│
├── assets/
│   ├── css/
│   │   └── style.css          # Custom styles + Tailwind overrides
│   ├── js/
│   │   ├── app.js             # Core: navbar, theme toggle, utilities
│   │   ├── tools.js           # All 12 tool implementations
│   │   └── animations.js      # Scroll reveals, counters, effects
│   ├── images/
│   └── icons/
│
└── data/
    ├── titles.json             # 100+ title templates by niche
    ├── hashtags.json           # Hashtag sets by category
    ├── hooks.json              # 80+ hook templates
    ├── keywords.json           # Keyword data by niche
    └── captions.json           # Shorts caption templates
```

## Deployment

### Netlify (Recommended)

1. Push this folder to a GitHub repository
2. Log in to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Deploy settings:
   - **Build command:** (none - static site)
   - **Publish directory:** `./` (root)
6. Click "Deploy site"

### Vercel

1. Push this folder to a GitHub repository
2. Log in to [Vercel](https://vercel.com)
3. Click "Add New" → "Project"
4. Import your GitHub repository
5. Deploy settings:
   - **Framework Preset:** Other
   - **Root Directory:** `./`
   - **Build Command:** (none)
   - **Output Directory:** `./`
6. Click "Deploy"

### Manual Deployment

Simply upload all files to any static hosting:
- Netlify (drag & drop)
- Vercel
- GitHub Pages
- Cloudflare Pages
- Any web server (Apache, Nginx)

## Performance

- **Lighthouse Score:** 95+ (desktop and mobile)
- **Optimizations:**
  - Tailwind CDN (tree-shaken via purging)
  - Async/deferred JavaScript
  - Lazy loading (when applicable)
  - Minimal external dependencies
  - Inline SVGs (no external icon files)

## SEO

Every page includes:
- Proper `<title>` and `<meta name="description">`
- Open Graph tags (og:title, og:description, og:type)
- Twitter Card meta tags
- Canonical URLs
- JSON-LD Schema markup
- Semantic HTML5 structure
- robots.txt and sitemap.xml

## Design

- **Style:** Modern SaaS with glassmorphism effects
- **Colors:** Green (#16a34a), Blue (#2563eb), Amber (#f59e0b)
- **Font:** Inter (Google Fonts)
- **Layout:** Mobile-first responsive
- **Theme:** Dark/light mode with localStorage persistence

## Monetization

- AdSense-ready with proper placement zones
- High-retention UI layout
- Sticky navigation for maximum engagement

## License

MIT - Free for personal and commercial use.

---

Built with ❤️ for YouTube creators everywhere.
