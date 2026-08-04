// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    'nuxt-toast',
    'nuxt-windicss',
    '@nuxt/hints',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@nuxt/ui',
    '@ant-design-vue/nuxt',
    '@antdv-next/nuxt',
    '@bubblesortt/nuxt-es-toolkit'
  ]
})