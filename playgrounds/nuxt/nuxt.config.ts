// Consumes the BUILT package exactly as a real app would (run `pnpm build` first).
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@badelellc/ui/nuxt'],
  css: ['~/assets/css/main.css'],
  muz: {
    theme: 'material',
    themes: ['normal'],
    scheme: 'auto',
    shape: 'rounded',
    icons: {
      styles: ['rounded', 'sharp'],
    },
  },
  devtools: { enabled: false },
})
