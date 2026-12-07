export default defineNuxtConfig({
  modules: ['@badelellc/ui/nuxt'],
  muz: {
    // Build options
    theme: 'material',
    themes: ['normal'],
    color: '#0b57d0',
    prefix: 'M',
    fonts: true,
    icons: {
      style: 'rounded',
      names: ['home', 'settings'],
    },

    // Runtime options
    scheme: 'auto',
    shape: 'rounded',
    ripple: 'wave',
    locale: 'en',
    defaults: {
      MButton: { variant: 'tonal' },
    },
  },
})
