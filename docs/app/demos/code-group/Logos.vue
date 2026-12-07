<script setup lang="ts">
import { fileLogo } from '@badelellc/ui/code'

const names = [
  'main.ts',
  'App.vue',
  'index.js',
  'Button.tsx',
  'lib.rs',
  'main.go',
  'app.py',
  'Main.java',
  'styles.css',
  'index.html',
  'data.json',
  'config.yaml',
  'Cargo.toml',
  'README.md',
  'schema.prisma',
  'query.graphql',
  'Dockerfile',
  'vite.config.ts',
  'nuxt.config.ts',
  'package.json',
  'pnpm-lock.yaml',
  '.env',
  'deploy.sh',
  'notes.klingon',
]
</script>

<template>
  <div class="grid w-full grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-3">
    <div v-for="name in names" :key="name" class="flex items-center gap-2 text-sm">
      <MFileIcon :name="name" :logos="fileLogo" size="sm" />
      <span class="truncate">{{ name }}</span>
    </div>
  </div>
</template>
