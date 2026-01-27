# CLAUDE.md - AI Assistant Guide for DoggyDoodles Napp

## Project Overview

DoggyDoodles Napp is a premium pet portrait NFT companion web application built for the SeeMyNFT platform. It's a React-based single page application (SPA) that displays pet digital profiles with a tiered subscription model controlling feature access.

**Tech Stack**: React 18 + Vite 5, no external CSS libraries (inline styles only)

## Quick Reference

```bash
# Install dependencies
npm install

# Start development server (opens localhost:3000)
npm run dev

# Build for production (outputs dist/doggydoodles-napp.js as IIFE)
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
│   └── main.jsx                  # React DOM entry point
├── public/
│   └── favicon.svg
├── index.html                    # HTML template with mobile viewport setup
├── vite.config.js                # Vite config: port 3000, IIFE output format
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

### Build Output
- Single IIFE bundle: `dist/doggydoodles-napp.js`
- Designed for easy embedding in SeeMyNFT platform
- All dependencies bundled, no separate CSS files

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
