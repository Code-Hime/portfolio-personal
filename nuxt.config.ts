// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: '2026-05-15',

  // Modules
  modules: [
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt',
    '@nuxt/image',
  ],

  // CSS
  css: [
    '@fortawesome/fontawesome-svg-core/styles.css',
    '~/assets/css/main.css',
  ],

  // App configuration
  app: {
    head: {
      title: 'Lauren Doss | Portfolio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Lauren Doss - Full Stack Developer & Designer Portfolio' },
        { name: 'keywords', content: 'developer, designer, portfolio, vue, nuxt, typescript' },
        { name: 'author', content: 'Lauren Doss' },
        { property: 'og:title', content: 'Lauren Doss | Portfolio' },
        { property: 'og:description', content: 'Full Stack Developer & Designer Portfolio' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/x-icon', sizes: '16x16 32x32 48x48', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
      ],
    },
  },

  // Google Fonts
  googleFonts: {
    families: {
      Inter: [400, 500, 600, 700],
    },
  },

  // TypeScript
  typescript: {
    strict: true,
    typeCheck: true,
  },

  // Bundle vue-fontawesome so it shares one fontawesome-svg-core instance with the plugin.
  build: {
    transpile: ['@fortawesome/vue-fontawesome'],
  },

  // Vite configuration
  vite: {
    optimizeDeps: {
      include: [
        '@fortawesome/fontawesome-svg-core',
        '@fortawesome/free-brands-svg-icons',
        '@fortawesome/free-regular-svg-icons',
        '@fortawesome/free-solid-svg-icons',
        '@fortawesome/vue-fontawesome',
        'vue-writer',
      ]
    }
  },
})
