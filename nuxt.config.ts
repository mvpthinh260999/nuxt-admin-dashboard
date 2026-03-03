export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },

  modules: [
    'vuetify-nuxt-module',
    '@pinia/nuxt'
  ],

  vuetify: {
    moduleOptions: {
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark'
      }
    }
  }
})