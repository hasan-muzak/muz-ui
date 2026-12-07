<script setup lang="ts">
const code = `export default defineNuxtConfig({
  modules: ['@badelellc/ui/nuxt'],
  muz: {
    theme: 'material',
    color: '#0b57d0',
  },
})`
</script>

<template>
  <MCodeBlock class="w-full" :code="code" lang="ts" filename="nuxt.config.ts" />
</template>
