// Nuxt 3 configuration for the Pangasinan Heritage Digital Showcase.
// The site is fully pre-rendered (SSG) with `npm run generate` and deployed to
// GitHub Pages by .github/workflows/deploy.yml.
//
// GitHub Pages serves a project site from a sub-folder:
//   https://urfavvmj.github.io/pangasinan-heritage-showcase/
// The workflow sets NUXT_APP_BASE_URL=/pangasinan-heritage-showcase/ when it
// builds, and Nuxt prefixes every page link and asset with it. Locally the
// base stays "/", so `npm run dev` works as before.
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  // Register every component by file name only, so the atomic folders
  // (atoms / molecules / organisms) organise files without changing tag names:
  // components/atoms/BaseButton.vue  ->  <BaseButton>
  components: [{ path: '~/components', pathPrefix: false }],

  // Global design tokens and base styles. No CSS framework and no web fonts:
  // the system font stack costs 0 KB on slow mobile data.
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      titleTemplate: '%s · Pangasinan Heritage',
      meta: [
        { name: 'description', content: 'Discover the heritage sites of Pangasinan: Hundred Islands, Cape Bolinao Lighthouse, Balungao Hot Spring and more.' },
        { name: 'theme-color', content: '#0b4f6c' }
      ]
      // The favicon link is added in app.vue, so it gets the base path too.
    }
  },

  // Pre-render every route at build time (JAMstack deployment).
  routeRules: {
    '/**': { prerender: true }
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/about', '/design-system']
    }
  },

  // Bundle all component CSS into one small stylesheet (about 3 KB gzipped)
  // so the browser makes one CSS request instead of one per component.
  vite: {
    build: { cssCodeSplit: false }
  },

  experimental: {
    // Ship no JS payload file for pages that do not need it.
    payloadExtraction: true
  }
})
