# DoggyDoodles Napp

A premium pet portrait NFT companion app built with React + Vite.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📁 Project Structure

```
doggydoodles-napp/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── DoggyDoodlesNapp.jsx  # Main app component
│   │   ├── Icons.jsx              # SVG icons & tab icons
│   │   └── Modals.jsx             # Upgrade, Tier, Photo modals
│   ├── data/
│   │   └── sampleData.js          # Pet data, tiers, records
│   ├── hooks/
│   │   └── useTier.js             # Tier management hook
│   ├── styles/
│   │   └── theme.js               # Colors & global styles
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Features

### Core NFT Content
- High-res portrait display
- Timelapse video player (Portrait+ tier)
- Certificate of authenticity
- Token ID & mint date

### Pet Profile
- Bio written from pet's perspective
- Stats (age, weight, breed, color)
- Personality traits (Portrait+ tier)
- Favorite things (Portrait+ tier)
- Family members

### Health Records (Masterpiece tier)
- Vaccination tracker with expiration
- Visit history with expandable details
- Emergency info (microchip, vet, allergies)

### Photo Gallery
- Grid layout with tap-to-expand
- Storage limits by tier
- Add photo functionality

### Memories Timeline
- Chronological milestone tracking
- Emoji-based memory cards
- Add memory functionality

## 💎 Tier System

| Feature | Sketch ($49) | Portrait ($149) | Masterpiece ($299) |
|---------|--------------|-----------------|-------------------|
| Portrait scan | ✓ | ✓ | ✓ |
| Basic profile | ✓ | ✓ | ✓ |
| Certificate | ✓ | ✓ | ✓ |
| Photos | 5 | 25 | Unlimited |
| Memories | 3 | 10 | Unlimited |
| Timelapse video | — | ✓ | ✓ |
| Personality | — | ✓ | ✓ |
| Favorites | — | ✓ | ✓ |
| Health records | — | — | ✓ |
| Family sharing | — | — | 3 people |
| Physical QR card | — | — | ✓ |
| Rainbow Bridge | — | — | ✓ |

## 🛠 Customization

### Change Sample Data
Edit `src/data/sampleData.js` to update:
- Pet info (name, breed, bio, etc.)
- Medical records & vaccinations
- Photos & memories
- Tier pricing & features

### Modify Theme
Edit `src/styles/theme.js` to customize:
- Color palette
- Global animations
- CSS variables

### Adjust Tiers
The `useTier` hook in `src/hooks/useTier.js` manages:
- Current tier state
- Access checking (`hasAccess`)
- Limits (`getLimit`)
- Upgrades (`upgradeTo`)

## 🔗 Integration Points

### Portrait Image
Replace the emoji placeholder in `DoggyDoodlesNapp.jsx`:
```jsx
// Find this section and add your image
<div style={{ aspectRatio: '4/5', ... }}>
  <img src={portraitUrl} alt="Pet portrait" />
</div>
```

### Timelapse Video
Add video player in the video section:
```jsx
{showVideo && hasAccess('portrait') && (
  <video src={timelapseUrl} controls />
)}
```

### Backend Integration
Replace sample data imports with API calls:
```jsx
import { useEffect, useState } from 'react'

const [petData, setPetData] = useState(null)

useEffect(() => {
  fetch('/api/pet/' + tokenId)
    .then(res => res.json())
    .then(setPetData)
}, [tokenId])
```

## 📱 Mobile Optimization

- Max width: 430px (iPhone Pro Max)
- Safe area handling for notch/home indicator
- Touch feedback on interactive elements
- Native-feeling tab bar
- Gesture-friendly tap targets

## 🎯 SeeMyNFT Integration

This napp is designed for the SeeMyNFT platform:
- Token ID displayed in certificate
- Tier stored as NFT metadata
- Portrait & video linked to IPFS/storage
- Health records encrypted for privacy

---

Built with ❤️ for DoggyDoodles
