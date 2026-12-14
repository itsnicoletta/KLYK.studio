import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defaultLocale, localizedPath, locales, pagePaths } from './src/i18n/paths.js'

const views = {
  home: 'Home',
  about: 'About',
  projects: 'Projects',
  contacts: 'Contacts',
  quickAudit: 'QuickAudit',
  projectDetail: 'ProjectDetail',
  services: 'ServicesDetail',
  otherServices: 'OtherServicesDetails',
}
const detailPages = new Set(['projectDetail', 'services', 'otherServices'])
const camelotPages = {
  '/camelot-floor': 'CamelotFloor',
  '/camelot-floor/privacy': 'CamelotFloorPrivacy',
  '/camelot-floor/terms': 'CamelotFloorTerms',
}
const sitemap = readFileSync(new URL('./public/sitemap.xml', import.meta.url), 'utf8')
const prerenderRoutes = Array.from(sitemap.matchAll(/<loc>https:\/\/klyk\.studio([^<]+)<\/loc>/g), ([, path]) => path)

function viewFile(name) {
  return fileURLToPath(new URL(`./src/views/${name}.vue`, import.meta.url))
}

export default defineNuxtConfig({
  srcDir: 'src/',
  compatibilityDate: '2025-07-15',
  telemetry: false,
  devtools: { enabled: false },
  pages: true,
  components: false,
  css: ['~/styles/style.css'],
  vite: { plugins: [tailwindcss()] },
  app: {
    head: {
      htmlAttrs: { lang: 'it' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon_klyk.svg' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://api.fontshare.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap' },
      ],
      meta: [
        { name: 'theme-color', content: '#141414' },
        { name: 'author', content: 'KLYK Studio' },
      ],
    },
  },
  hooks: {
    'pages:extend'(pages) {
      for (const locale of locales) {
        for (const [page, view] of Object.entries(views)) {
          const path = detailPages.has(page)
            ? `/${locale}/${pagePaths[page][locale]}/:slug`
            : localizedPath(locale, page)
          pages.push({ name: `${view}-${locale}`, path, file: viewFile(view), meta: { page, locale } })
        }
      }

      for (const [path, view] of Object.entries(camelotPages)) {
        pages.push({ name: view, path, file: viewFile(view), meta: { locale: 'en' } })
      }
    },
  },
  build: { transpile: ['gsap'] },
  nitro: {
    preset: 'static',
    prerender: {
      routes: prerenderRoutes,
      crawlLinks: false,
      failOnError: true,
    },
  },
  routeRules: {
    '/': { redirect: { to: localizedPath(defaultLocale, 'home'), statusCode: 301 } },
  },
})

