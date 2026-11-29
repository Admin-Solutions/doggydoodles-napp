# CLAUDE.md - AI Assistant Guide for DoggyDoodles Napp

## Project Overview

DoggyDoodles Napp is a premium pet portrait NFT companion web application built for the SeeMyNFT platform. It's a React-based single page application (SPA) that displays pet digital profiles with a tiered subscription model controlling feature access.

**Tech Stack**: React 19 + Vite 7, no external CSS libraries (inline styles only). Production builds use the platform's shared React (see Build Output).

## Quick Reference

```bash
# Install dependencies
npm install

# Start development server (opens localhost:3000)
npm run dev

# Build for production (vite build, then scripts/wrap-bundle.js; outputs dist/assets/index-*.js)
npm run build

# Preview production build
npm run preview
```

## Codebase Structure

```
doggydoodles-napp/
├── src/
│   ├── components/
│   │   ├── DoggyDoodlesNapp.jsx  # Main app (~1400 lines) - all tabs & state
│   │   ├── DesktopLayout.jsx     # Sidebar & desktop container components
│   │   ├── Icons.jsx             # SVG icon components & paths
│   │   └── Modals.jsx            # Upgrade, Tier, Photo, Memory modals
│   ├── data/
│   │   └── sampleData.js         # Tier definitions, sample pet/health/photo data
│   ├── hooks/
│   │   ├── useTier.js            # Tier state: hasAccess(), getLimit(), upgradeTo()
│   │   └── useResponsive.js      # Viewport tracking: isMobile, isTablet, isDesktop
│   ├── styles/
│   │   └── theme.js              # Colors, animations, breakpoints, layout constants
│   ├── App.jsx                   # Root component wrapper
│   ├── shims/                    # react, react-dom, react-dom/client, jsx-runtime → window.React* (prod only)
│   └── main.jsx                  # React DOM entry point
├── public/
│   └── favicon.svg
├── index.html                    # HTML template with mobile viewport setup
├── scripts/wrap-bundle.js        # Post-build: wraps the bundle so the auth bundle loads first
├── deploy.config.json            # CDN deploy identity (web package 817574)
├── vite.config.js                # Vite config: port 3000, prod-only React aliases to src/shims
└── package.json
```

## Key Files to Understand

### `src/components/DoggyDoodlesNapp.jsx`
The monolithic main component containing:
- Tab navigation (Portrait, Profile, Health, Gallery, Memories)
- All tab content rendering with responsive layouts
- Modal state management
- Tier access validation logic

### `src/data/sampleData.js`
Central data definitions:
- `tiers` object: sketch, portrait, masterpiece with prices, features, limits
- `tierOrder` array: `['sketch', 'portrait', 'masterpiece']`
- Sample data: `petData`, `medicalRecords`, `vaccinations`, `photos`, `memories`, `emergencyInfo`

### `src/hooks/useTier.js`
Tier management hook providing:
- `currentTier` - Current tier state (default: 'portrait')
- `hasAccess(tier)` - Check if user has access to a tier level
- `getLimit(type)` - Get photo/memory limits for current tier
- `upgradeTo(newTier)` - Upgrade tier if higher than current

### `src/styles/theme.js`
Design system constants:
- `colors` - Dark theme palette (bg: #0a0a0f, accent: #60a5fa)
- `globalAnimations` - CSS keyframes (fadeIn, pulse, shimmer, slideInLeft)
- `BREAKPOINTS` - Responsive breakpoints (mobile: 768, tablet: 1024)
- `LAYOUT` - Dimensions (sidebarWidth: 220, maxContentWidth: 900)

## Architecture Patterns

### Styling Approach
- **No CSS files** - All styles are inline React style objects
- Theme values imported from `theme.js`
- Responsive styles applied via `useResponsive()` hook conditionals
- Global animations injected via `<style>` tag from `globalAnimations`

### Tier-Gated Features
Features are gated by tier level using the `hasAccess()` function:
```jsx
// Check access before rendering
{hasAccess('portrait') && <TimelapseVideo />}

// Show upgrade prompt for locked features
{!hasAccess('masterpiece') && <LockedOverlay onClick={showUpgrade} />}
```

### Responsive Design
- **Mobile-first** with max-width 430px for phone layouts
- Desktop adds fixed 220px sidebar via `DesktopLayout.jsx`
- Breakpoints: mobile (<768), tablet (768-1024), desktop (>=1024)
- Touch states for mobile, hover states for desktop

### Build Output (shared runtime)
- One bundle: `dist/assets/index-*.js`, no CSS file (inline styles only)
- **No React of its own in production.** `vite.config.js` aliases `react`, `react-dom`, `react-dom/client` and
  `react/jsx-runtime` to `src/shims/*`, which read `window.React` / `ReactDOM` / `ReactDOMClient` / `ReactJSXRuntime`
  from the SeeMyNFT auth bundle. `scripts/wrap-bundle.js` wraps the bundle in an async IIFE that loads the auth
  bundle first (manifest key or the cache-busted loader URL) and awaits `SeeMyNFTAuth:ready`.
- Dev (`npm run dev`) keeps bundled React for HMR; the shims are production only.
- The wrap refuses a bundle with top-level `import`/`export` or `import.meta`: don't use `import.meta.env` in `src/`.
- Stay on the auth bundle's React major (19). The contract: knowledge node 1025536 "Napp Integration Prompt".

### Deploy
- `deploy.config.json`: web package 817574, JS file RAID 817577 (series `076EA711…`, WET Both, "JS DD NAPP Doggy Doodles").
- Deploy only through Dev Desk (the card's Merge & deploy, or the Deploy button); never `deploy.mjs` by hand.
- Token pages: NFT 817543 "Doggy Doodle", e.g. `https://seemynft.page/mytoken/745281B1-9FC9-4202-9BD0-D3FCBCFE66A6`.

## Conventions

### Code Style
- Functional components with hooks only
- Inline styles using style objects (not className)
- Component files use PascalCase (`.jsx` extension)
- Data/utility files use camelCase (`.js` extension)

### State Management
- Local component state via `useState`
- Custom hooks for shared logic (`useTier`, `useResponsive`)
- No external state library (Redux, Zustand, etc.)

### File Organization
- Components in `src/components/`
- Hooks in `src/hooks/`
- Data/constants in `src/data/`
- Theme/styles in `src/styles/`

## Tier System

| Tier | Price | Photos | Memories | Key Features |
|------|-------|--------|----------|--------------|
| sketch | $49 | 5 | 3 | Basic portrait, profile, certificate |
| portrait | $149 | 25 | 10 | + Timelapse video, personality, favorites |
| masterpiece | $299 | Unlimited | Unlimited | + Health records, family sharing, QR card |

Tier order is significant: `sketch < portrait < masterpiece`

## Common Tasks

### Adding a New Tab
1. Add tab icon in `Icons.jsx`
2. Add tab to navigation array in `DoggyDoodlesNapp.jsx`
3. Create render function for tab content
4. Add tier gating if needed using `hasAccess()`

### Adding New Sample Data
Edit `src/data/sampleData.js` - export new data and import where needed

### Modifying Theme Colors
Edit `src/styles/theme.js` - update `colors` object

### Adding New Modal
1. Create modal component in `Modals.jsx`
2. Add modal state in `DoggyDoodlesNapp.jsx`
3. Export from `Modals.jsx` and import in main component

## Testing

**No testing infrastructure exists.** This is a demo/showcase application.

If adding tests:
- Vitest is the natural choice (same ecosystem as Vite)
- React Testing Library for component tests
- Add to `package.json` devDependencies

## Important Notes

- **No backend** - All data is client-side sample data
- **Placeholder images** - Images use external placeholder URLs, prepared for IPFS
- **Video placeholder** - Timelapse video section uses placeholder, expects real URL
- **Token ID** - NFT token ID hardcoded in sample data (#DD-2024-0842)
- **Safe area handling** - index.html configured for mobile notch/home indicator

## Integration Points

When connecting to real backend:
1. Replace imports from `sampleData.js` with API calls
2. Fetch pet data by token ID from SeeMyNFT platform
3. Load images/videos from IPFS or platform storage
4. Sync tier status with NFT metadata
