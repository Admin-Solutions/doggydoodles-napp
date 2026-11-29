import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    // VITE_BASE (e.g. "/local-napp/") lets nexus-ui proxy this dev server
    // under /local-napp/* when testing the napp inside the shell.
    base: env.VITE_BASE || '/',
    plugins: [react()],

    // ── Shared-runtime shims (production only) ───────────────────────────────
    // The napp ships no React of its own: it comes from the auth bundle's
    // window.React. Works because scripts/wrap-bundle.js wraps the production
    // build in an async IIFE that loads auth FIRST and awaits
    // SeeMyNFTAuth:ready before any module body runs. Dev keeps bundled React
    // for HMR.
    resolve: mode === 'production' ? {
      alias: [
        { find: /^react\/jsx-runtime$/, replacement: resolve(__dirname, 'src/shims/jsx-runtime.js') },
        { find: /^react-dom\/client$/, replacement: resolve(__dirname, 'src/shims/react-dom-client.js') },
        { find: /^react-dom$/, replacement: resolve(__dirname, 'src/shims/react-dom.js') },
        { find: /^react$/, replacement: resolve(__dirname, 'src/shims/react.js') },
      ],
    } : {},

    // vite 7's default target (baseline-widely-available) drops older Safari;
    // pinned to the vite 5/6 default (card 1120670, lesson 1120090).
    build: {
      target: ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14'],
    },

    server: {
      port: 3000,
      open: true,
    },
  }
})
