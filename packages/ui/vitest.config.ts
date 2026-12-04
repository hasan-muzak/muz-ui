import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [
    vue(),
  ],
  test: {
    environment: 'happy-dom',
    include: ['test/**/*.test.ts'],
    // It keeps a compiled component when only the file with its prop types has changed.
    fsModuleCache: false,
    // Its published ESM has extensionless imports that Node cannot resolve.
    server: {
      deps: {
        inline: ['@material/material-color-utilities'],
      },
    },
  },
})
