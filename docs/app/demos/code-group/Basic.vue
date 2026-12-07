<script setup lang="ts">
const files = [
  {
    name: 'main.ts',
    code: `import { createApp } from 'vue'
import { createMuz } from '@badelellc/ui'
import App from './App.vue'

createApp(App).use(createMuz()).mount('#app')`,
  },
  {
    name: 'App.vue',
    code: `<template>
  <MButton variant="tonal">Save</MButton>
</template>`,
  },
  {
    name: 'user.schema.ts',
    code: `export interface User {
  id: string
  name: string
  email: string
}`,
  },
  {
    name: 'package.json',
    code: `{
  "dependencies": {
    "@badelellc/ui": "latest"
  }
}`,
  },
]
</script>

<template>
  <MCodeGroup class="w-full" :files="files" />
</template>
