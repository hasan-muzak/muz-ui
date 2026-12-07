<script setup lang="ts">
const code = `export default defineNuxtConfig({
  modules: ['@badelellc/ui/nuxt'],
})`
</script>

<template>
  <MCodeBlock
    class="w-full"
    :code="code"
    lang="ts"
    filename="nuxt.config.ts"
    :ui="{
      header: 'bg-surface-container-high',
      filename: 'font-semibold text-on-surface',
      copy: 'opacity-100',
      copyButton: 'bg-primary-container text-on-primary-container',
    }"
  />
</template>
