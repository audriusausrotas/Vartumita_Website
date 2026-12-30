import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/fonts'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },

  app: {
    head: {
      htmlAttrs: { lang: 'lt' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#4a4a4a' },
        // Google Search Console patvirtinimas (perkeltas iš senos Duda svetainės)
        { name: 'google-site-verification', content: '20o-NykGDqUhmDA3RLc697Si58CIHGxFZSP39t20SmI' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },

  runtimeConfig: {
    // Vartumitos sistema (Platforma): iš šalia esančio …/site – paskelbti pakeitimai, …/siteMedia – nuotraukos. Serveryje – vietinis adresas: NUXT_CONTENT_URL (/etc/tinklapiai/vartumita.env)
    contentUrl: 'https://vartumita.mtsoft-apps.lt/api/website/content',
    public: {
      // Naudojama canonical, OG ir sitemap absoliutiems adresams
      siteUrl: 'https://www.vartumita.lt',
      // Kieno redaktorius gali rodyti peržiūrą savo lange (NUXT_PUBLIC_PLATFORM_URL)
      platformUrl: 'https://vartumita.mtsoft-apps.lt',
    },
  },

  // Šriftai parsiunčiami build metu ir aptarnaujami iš savo serverio (be užklausų į Google). Klientas renkasi iš app/svetaine/sriftai.ts;
  // naršyklė atsisiunčia tik pasirinktus.
  fonts: {
    defaults: { subsets: ['latin', 'latin-ext'] },
    families: [
      { name: 'Noto Serif', provider: 'google', weights: [400, 700], global: true },
      { name: 'Source Sans 3', provider: 'google', weights: [400, 600, 700], global: true },
      ...['Lora', 'Playfair Display', 'Open Sans', 'Montserrat'].map((name) => ({ name, provider: 'google', weights: [400, 700], global: true })),
    ],
  },

  routeRules: {
    // Paveiksliukų vardai nėra hash'inti, todėl ne „immutable“, o 30 d. kešas
    '/img/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
  },
})
