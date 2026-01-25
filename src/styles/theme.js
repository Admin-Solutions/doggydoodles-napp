export const breakpoints = {
  mobile: 768,
  tablet: 1024,
  desktop: 1024,
}

export const globalStyles = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }

  /* Mobile touch states */
  @media (max-width: 1023px) {
    .card:active { transform: scale(0.98); }
    .tab-btn:active { transform: scale(0.9); }
    .photo-item:active { transform: scale(0.95); }
    .sidebar-btn:active { transform: scale(0.95); }
  }

  /* Desktop hover states */
  @media (min-width: 1024px) {
    .card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    }
    .tab-btn {
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .tab-btn:hover {
      background: rgba(96, 165, 250, 0.1);
    }
    .photo-item {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .photo-item:hover {
      transform: scale(1.02);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    }
    .sidebar-btn {
      transition: background 0.2s ease, transform 0.2s ease;
    }
    .sidebar-btn:hover {
      background: rgba(96, 165, 250, 0.1);
    }
  }

  * { -webkit-tap-highlight-color: transparent; }
  ::-webkit-scrollbar { display: none; }
`

export const colors = {
  bg: '#0a0a0f',
  bgCard: '#1e293b',
  bgCardDark: '#0f172a',
  bgOverlay: 'rgba(10, 10, 15, 0.4)',

  text: '#f1f5f9',
  textSecondary: '#e2e8f0',
  textMuted: '#94a3b8',
  textDim: '#64748b',

  accent: '#60a5fa',
  accentAlt: '#3b82f6',

  success: '#22c55e',
  successBg: '#059669',

  gold: '#f59e0b',
  purple: '#8b5cf6',

  border: 'rgba(148, 163, 184, 0.1)',
  borderLight: 'rgba(148, 163, 184, 0.08)',
}

export const layout = {
  sidebarWidth: 220,
  maxContentWidth: 900,
  mobileMaxWidth: 430,
}
