import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { PRICE, TRIAL } from './src/data/camelotFloor.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'camelot-floor-metadata',
      transformIndexHtml(html) {
        return html.replaceAll('%CAMELOT_FLOOR_DESCRIPTION%', `Camelot Floor: a Windows app for DJs. Tell it how the floor feels and the Camelot wheel shows which key to mix into next. ${TRIAL}, then ${PRICE}.`)
      },
    },
  ],
  build: {
    rollupOptions: {
      input: ['index.html', 'camelot-floor.html', 'camelot-floor/privacy.html', 'camelot-floor/terms.html'],
    },
  },
})
