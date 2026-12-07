import { MuzResolver } from '@badelellc/ui/vite'
import Components from 'unplugin-vue-components/vite'

// In vite.config.ts, with `muz({ components: false })`:
Components({
  resolvers: [
    MuzResolver(),
  ],
})
