import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import {VitePWA} from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),

    VitePWA({
      // UPDATES: when you deploy a new version, the phone picks it up by itself on the next open
      registerType: 'autoUpdate',

      // MANIFEST: the app's "ID card", used by Add to Home Screen
      manifest: {
        name: 'Bustle',                 // full name (install screen)
        short_name: 'Bustle',           // label under the Home Screen icon
        description: 'Offline gym logger',
        start_url: '/',                 // the page that opens when you tap the icon
        display: 'standalone',          // full-screen, no Safari address bar
        background_color: '#000000',    // splash-screen colour while it opens
        theme_color: '#000000',         // status-bar colour
      },

      // WORKBOX: which built files the service worker saves onto the phone ("precache")
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],

  server: {
    port: 5174,
    strictPort: true,
  }
})
