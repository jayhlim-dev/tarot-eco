# Tarot Eco - Complete Tarot Reading Application

A modern, fully-featured tarot reading application built with Next.js, featuring daily/monthly card draws, full deck exploration, history tracking, and PWA support.

## Features

### Core Features
- ✅ **Daily Tarot Card** - Draw one card per day, cached in localStorage
- ✅ **Monthly Tarot Card** - Monthly ritual reading with date boundaries
- ✅ **Full Tarot Deck** - Browse all 78 cards with search and filtering
- ✅ **Card Detail Pages** - Comprehensive meanings (upright, reversed, love, career, health)
- ✅ **History & Journal** - Track all draws with personal notes
- ✅ **Shuffle Animation** - Beautiful card shuffle with Framer Motion
- ✅ **Theme System** - Light, Dark, and Mystic themes
- ✅ **Share as Image** - Export cards as shareable images
- ✅ **Onboarding Flow** - Welcome experience for new users
- ✅ **PWA Support** - Installable app with offline capabilities

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TailwindCSS 4**
- **Framer Motion** - Animations
- **Zustand** - State management (optional, using localStorage)
- **html-to-image** - Share functionality
- **Lucide React** - Icons

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Create PWA icons:**
You'll need to create two icon files in the `public` folder:
- `icon-192.png` (192x192px)
- `icon-512.png` (512x512px)

You can use any image editor or online tool to create these. They should be square PNG images with your app logo/icon.

3. **Run development server:**
```bash
npm run dev
```

4. **Build for production:**
```bash
npm run build
npm start
```

## API Integration

The app uses free public tarot APIs:
- Primary: `https://tarot-api.onrender.com/api/v1`
- Fallback: `https://rws-cards-api.herokuapp.com/api/v1`

The API service automatically falls back if the primary API is unavailable.

## Project Structure

```
├── app/
│   ├── daily/          # Daily card page
│   ├── monthly/        # Monthly card page
│   ├── deck/           # Full deck page
│   │   └── [slug]/     # Individual card detail pages
│   ├── history/        # History/journal page
│   ├── onboarding/     # Onboarding flow
│   └── layout.jsx      # Root layout with theme support
├── components/
│   ├── ui/             # Reusable UI components
│   ├── tarot-card.jsx  # Card display component
│   ├── card-grid.jsx   # Deck grid with search/filter
│   ├── daily-card-viewer.jsx
│   ├── monthly-card-viewer.jsx
│   ├── tarot-history.jsx
│   ├── theme-switcher.jsx
│   ├── shuffle-animation.jsx
│   ├── suggested-cards.jsx
│   └── share-card.jsx
├── lib/
│   ├── tarot-api.js    # API service
│   ├── cache-service.js # localStorage utilities
│   ├── tarot-draw.js   # Card drawing logic
│   └── utils.js        # Utility functions
└── public/
    ├── manifest.json   # PWA manifest
    └── sw.js           # Service worker
```

## Features in Detail

### Daily/Monthly Cards
- Cards are cached in localStorage with timestamps
- Users can only draw once per day/month
- Cards are automatically added to history

### History & Journal
- All drawn cards are saved to history
- Users can add personal notes to each entry
- Timeline view with relative dates
- Clear history functionality

### Themes
- **Light**: Clean, bright interface
- **Dark**: Moody, dark interface
- **Mystic**: Purple gradient with starry background
- Theme preference saved in localStorage

### PWA Features
- Installable on mobile and desktop
- Service worker for offline support
- App shortcuts for quick access
- Manifest with proper metadata

## Customization

### Changing API
Edit `lib/tarot-api.js` to use a different tarot API. The service expects cards with:
- `name` - Card name
- `suit` - Card suit/type
- `meaning_up` - Upright meaning
- `meaning_rev` - Reversed meaning
- `desc` - Description
- `image` or `images.png` - Image URL

### Styling
The app uses TailwindCSS. Theme colors can be customized in `styles/globals.css` under the theme classes.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- PWA features require HTTPS (or localhost for development)

## License

MIT

