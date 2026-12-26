import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const base = process.env.GITHUB_PAGES === 'true' ? '/swipocracy/' : '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg', 'icons/*.png', 'sprites/chars/*.jpg', 'sprites/chars/*.png'],
      workbox: {
        globIgnores: ['**/*.mp4', '**/*.mp3', '**/*.ogg']
      },
      manifest: {
        name: 'СВАЙПОКРАТИЯ',
        short_name: 'Свайпократия',
        description: 'Сатирическая карточная стратегия в духе Reigns: державы, соседи, войны и 26 озвученных кат-сцен',
        lang: 'ru',
        display: 'standalone',
        orientation: 'portrait',
        theme_color: '#141218',
        background_color: '#141218',
        start_url: base,
        scope: base,
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          },
          {
            src: 'icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any'
          }
        ]
      }
    })
  ],
  server: {
    port: 5173,
    allowedHosts: true
  }
});
