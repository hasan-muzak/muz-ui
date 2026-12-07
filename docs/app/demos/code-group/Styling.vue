<script setup lang="ts">
const files = [
  { name: 'nuxt.config.ts', code: `export default defineNuxtConfig({\n  modules: ['@badelellc/ui/nuxt'],\n})` },
  { name: 'app.config.ts', code: `export default defineAppConfig({})` },
]
</script>

<template>
  <MCodeGroup
    class="w-full"
    :files="files"
    :ui="{
      header: 'bg-surface-container-high',
      tab: 'font-sans font-medium',
      tabLogo: 'grayscale',
      copy: 'opacity-100',
      copyButton: 'bg-primary-container text-on-primary-container',
    }"
  />
</template>
