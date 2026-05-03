# Buzz Vocab - 英文單字學習網站 🐝

A fun, mobile-first English vocabulary learning app for "嗡嗡" (Buzz). Built with Bun + Astro, deployed on Cloudflare Pages.

## ✨ Features

- **5 Learning Modes**: Flashcards, Quiz, Typing Challenge, Word Match, Daily Quests
- **55+ Built-in Words**: Common English vocabulary with definitions, examples, and translations
- **Progress Tracking**: LocalStorage-based stats, streaks, and achievements
- **Light/Dark Mode**: Easy on the eyes for daily learning
- **Offline Ready**: Works without internet after first load
- **Mobile-First**: Large buttons, card-based UI optimized for phone usage

## 🛠️ Tech Stack

- **Runtime**: Bun
- **Framework**: Astro 6.x
- **Deployment**: Cloudflare Pages
- **Storage**: localStorage (no backend needed)

## 🚀 Getting Started

```bash
# Install dependencies
bun install

# Start development server
bun dev

# Build for production
bun run build

# Preview production build
bun preview
```

## ☁️ Cloudflare Pages Deployment (Wrangler CLI)

| Setting | Value |
|---------|-------|
| Framework preset | Astro |
| Build command | `bun run build` |
| Output directory | `dist` |
| Root directory | `/` |
| Node/Bun version | Node 18+ / Bun 1.0+ |

### Wrangler Commands
```bash
# Create project (one-time)
CLOUDFLARE_ACCOUNT_ID=abb8ec8efb3bf663e3a620ac4f1642e1 npx wrangler pages project create buzz-vocab --production-branch=main

# Deploy
CLOUDFLARE_ACCOUNT_ID=abb8ec8efb3bf663e3a620ac4f1642e1 npx wrangler pages deploy dist/ --project-name=buzz-vocab
```

**Live URL**: https://bc3a7bcd.buzz-vocab.pages.dev

### Environment Notes
- No environment variables required
- Pure client-side app - no server-side rendering needed
- All data persists in browser localStorage

## 🌐 Suggested Domain

**Subdomain**: `vocab.bruneng.com`

## 📱 App Pages

| Page | Description |
|------|-------------|
| 🏠 Home | Dashboard with daily quests, stats, quick start |
| 🃏 Cards | Flashcard mode - tap to flip, mark know/unknown |
| ❓ Quiz | Multiple choice - test your vocabulary knowledge |
| ⌨️ Type | Spelling challenge with hints and streak tracking |
| 🔗 Match | Word matching game - pair English with Chinese |
| 📚 Words | Browse, search, filter, and add custom words |
| 📊 Stats | View learning progress and achievements |

## 🎨 Design

- **Colors**: Honey Yellow (#F5C842), Deep Blue (#1E3A5F), Light Background (#FFF9E6)
- **Theme**: Fun, game-like (Duolingo/Quizlet inspired) but not childish
- **Emoji**: 🐝 Bee mascot for motivation

## 📋 Word Data Structure

Each word includes:
- `word` - English word
- `partOfSpeech` - e.g., n., v., adj.
- `zhMeaning` - Chinese translation
- `englishDefinition` - English definition
- `exampleSentence` - Example usage
- `exampleTranslation` - Chinese translation of example
- `difficulty` - easy / medium / hard
- `tags` - categories like work, study, emotion

## 🔧 Project Structure

```
src/
├── data/
│   └── vocabulary.ts    # 55+ English words
├── utils/
│   └── storage.ts      # localStorage utilities
├── types.ts            # TypeScript interfaces
└── pages/
    └── index.astro     # Main SPA app
```

## 📝 Notes

- All progress is stored locally in the browser
- Reset functionality requires confirmation
- Daily quests reset at midnight (local time)
- Custom words are prefixed with `custom-`