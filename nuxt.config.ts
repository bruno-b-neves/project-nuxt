// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/scss/styles.scss'],
  postcss: {
    plugins: {
      autoprefixer: {}
    }
  },
  vite: {
    css: {
     preprocessorOptions: {
        scss: {
          silenceDeprecations: [
            'import',
            'mixed-decls',
            'color-functions',
            'global-builtin',
            'legacy-js-api',
            'if-function'
          ],
        },
     },
    },
  }
})
