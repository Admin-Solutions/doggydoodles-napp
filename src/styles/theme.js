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
  .card:active { transform: scale(0.98); }
  .tab-btn:active { transform: scale(0.9); }
  .photo-item:active { transform: scale(0.95); }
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
