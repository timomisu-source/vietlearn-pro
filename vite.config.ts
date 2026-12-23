import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { defineConfig } from 'vitest/config';

interface VercelConfig {
  headers: { source: string; headers: { key: string; value: string }[] }[];
}

// `vite preview` serves the same security headers as production, so the
// end-to-end tests catch anything the Content Security Policy would block.
const vercel = JSON.parse(readFileSync('./vercel.json', 'utf8')) as VercelConfig;
const productionHeaders = Object.fromEntries(
  (vercel.headers.find((h) => h.source === '/(.*)')?.headers ?? []).map((h) => [h.key, h.value]),
);

const searchText =
  'An app for learning Vietnamese. Pick a silk lantern to hear the six tones, learn first phrases in a Northern or Southern accent, play an ear-training game, or read short illustrated stories about Vietnamese culture. Deep lacquer red and gold, set on a river at night.';

/** The artifact frame puts its own bar at the top, and wants a description for search. */
const artifactPage: Plugin = {
  name: 'artifact-page',
  transformIndexHtml: (html) =>
    html.replace(', viewport-fit=cover', '').replace('</title>', `</title>\n    <meta name="claude:search" content="${searchText}" />`),
};

export default defineConfig(({ mode }) => ({
  base: mode === 'artifact' ? './' : '/',
  plugins: [
    react(),
    tailwindcss(),
    mode === 'artifact' && artifactPage,
    VitePWA({
      disable: mode === 'artifact',
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'theme.js'],
      manifest: {
        name: 'VietLearn Pro',
        short_name: 'VietLearn',
        description: 'Learn Vietnamese, one real conversation at a time.',
        lang: 'en',
        start_url: '/',
        display: 'standalone',
        background_color: '#FAF4E6',
        theme_color: '#A3212B',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,mp3}'],
        // Tone words and first phrases work offline from the start. The rest is kept once heard.
        globIgnores: ['audio/*/*/{v,s,r,e,t,story}-*.mp3'],
        runtimeCaching: [{ urlPattern: ({ url }) => url.pathname.startsWith('/audio/'), handler: 'CacheFirst', options: { cacheName: 'clips-v1', expiration: { maxEntries: 4000, maxAgeSeconds: 60 * 60 * 24 * 30 } } }],
        navigateFallbackDenylist: [/^\/api\//],
      },
    }),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // Inlined fonts would be data: URLs, which the CSP blocks.
  build: { assetsInlineLimit: 0 },
  preview: { headers: productionHeaders },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}', 'tests/unit/**/*.test.ts'],
  },
}));
