// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@pinia/nuxt',
    'nuxt-echarts',
    'pinia-plugin-persistedstate/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true }
  },

  echarts: {
    renderer: 'svg',
    charts: ['LineChart', 'PieChart'],
    components: ['TooltipComponent', 'LegendComponent', 'GridComponent', 'TitleComponent', 'DatasetComponent'],
    features: ['LabelLayout', 'UniversalTransition']
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  vite: {
    optimizeDeps: {
      include: [
        '@nuxt/ui',
        '@pinia/nuxt',
        'pinia',
        'pinia-plugin-persistedstate'
      ]
    }
  },

  compatibilityDate: '2025-01-15',
})
