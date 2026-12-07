import muz from '@badelellc/ui/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import config from './muz.config'

export default defineConfig({
  plugins: [
    vue(),
    muz({ ...config, color: '#0b57d0' }),
  ],
})
