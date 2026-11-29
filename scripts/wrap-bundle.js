/**
 * wrap-bundle.js — post-processes dist/assets/index-*.js by wrapping the
 * entire built bundle in an async IIFE that loads the CDN auth bundle
 * FIRST, then evaluates the bundle body.
 *
 * Required for the shared-React pattern (vite resolve.alias → src/shims/*).
 * Without this wrap, module-level React API calls (createContext, forwardRef,
 * memo, etc.) execute during bundle load, BEFORE auth.js has set
 * window.React — and the shims throw.
 *
 * Same pattern as nexus-ui's scripts/wrap-bundle.js. See
 * mtthg-database:_memory/plans/drawer-cdn-abi.md Section K.
 *
 * Safety:
 *   - Rollup produces a single-entry bundle with no top-level import/export
 *     statements in doggydoodles-napp's app build (verified via `grep -c "^import"`).
 *     This makes the bundle body safe to wrap in an IIFE.
 *   - Dev mode (vite serve) doesn't run this script, so HMR keeps working.
 *
 * IMPORTANT: doggydoodles-napp's bundle is loaded by the server's HTML as a CLASSIC
 * <script> tag (NOT type="module"). The async IIFE wrap works in classic
 * script context. If any top-level `import.meta` slips into the bundle,
 * the script will fail to PARSE — guard with the import-detection check
 * below.
 */

import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { resolve, dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const ASSETS_DIR = resolve(ROOT, 'dist', 'assets')

const entries = readdirSync(ASSETS_DIR).filter((f) => /^index-.*\.js$/.test(f))
if (entries.length === 0) {
  console.error('[wrap-bundle] no dist/assets/index-*.js found — run `vite build` first')
  process.exit(1)
}

// Auth loader URL — same cache-busting convention as every other host. The
// loader is uploaded to the seemynft-auth-package-as-java-script-file series.
const AUTH_LOADER_BASE =
  'https://image.admin.solutions/seemynft-auth-package-as-java-script-file-' +
  '__BUST__/58854df7-05b1-401d-a35e-4b7f1e407fc2' +
  '/1e6d512e-f4ed-49dd-8715-3f1514a40491/003ea398-d606-4400-9308-ed142dcd5149'

const PROLOGUE = `(async function(){
if(!window.SeeMyNFTAuth){
var __m=window.__BUNDLE_MANIFEST__;
var __auth_url=(__m&&__m['AFE54C8E-12FF-4C6C-95C8-465DA8557670'])||${JSON.stringify(AUTH_LOADER_BASE)}.replace('__BUST__',Math.random().toString(36).slice(2));
await new Promise(function(resolve,reject){
var s=document.createElement('script');s.src=__auth_url;s.async=false;
var t=setTimeout(function(){reject(new Error('[doggydoodles-napp] auth bundle load timeout (15s)'))},15000);
var ready=function(){clearTimeout(t);resolve()};
window.addEventListener('SeeMyNFTAuth:ready',ready,{once:true});
s.onload=function(){if(window.SeeMyNFTAuth)ready()};
s.onerror=function(){clearTimeout(t);reject(new Error('[doggydoodles-napp] failed to load auth bundle'))};
document.head.appendChild(s)
})
}
`

const EPILOGUE = `
})().catch(function(err){
console.error('[doggydoodles-napp] bootstrap failed:',err);
});
`

for (const entry of entries) {
  const path = join(ASSETS_DIR, entry)
  const original = readFileSync(path, 'utf8')

  // Sanity check — no top-level import/export (would break the IIFE wrap).
  if (/^\s*(import|export)\s/m.test(original)) {
    console.error(`[wrap-bundle] ${entry} contains top-level import/export — wrap would break it.`)
    process.exit(1)
  }
  // Sanity check — no import.meta (classic-script context fails to parse).
  if (/\bimport\.meta\b/.test(original)) {
    console.error(`[wrap-bundle] ${entry} contains import.meta — would fail in classic <script> context.`)
    console.error('  Source likely uses import.meta.env or import.meta.url. Refactor to avoid.')
    process.exit(1)
  }

  const wrapped = PROLOGUE + original + EPILOGUE
  writeFileSync(path, wrapped, 'utf8')

  const before = original.length
  const after = wrapped.length
  console.log(`  [wrap-bundle] ${entry}: ${(before / 1024).toFixed(2)} KB → ${(after / 1024).toFixed(2)} KB (added ${after - before} bytes)`)
}

console.log('')
console.log('  Bundle wrapped in async IIFE that loads the CDN auth bundle before')
console.log('  evaluating React-touching module bodies. Upload as before.')
console.log('')
