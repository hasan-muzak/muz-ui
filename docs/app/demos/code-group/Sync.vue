<script setup lang="ts">
const install = [
  {
    name: 'npm.sh',
    label: 'npm',
    icon: 'terminal',
    code: 'npm install @badelellc/ui',
  },
  {
    name: 'pnpm.sh',
    label: 'pnpm',
    icon: 'terminal',
    code: 'pnpm add @badelellc/ui',
  },
  {
    name: 'yarn.sh',
    label: 'yarn',
    icon: 'terminal',
    code: 'yarn add @badelellc/ui',
  },
  {
    name: 'bun.sh',
    label: 'bun',
    icon: 'terminal',
    code: 'bun add @badelellc/ui',
  },
]
const run = [
  {
    name: 'npm.sh',
    label: 'npm',
    icon: 'terminal',
    code: 'npm run dev',
  },
  {
    name: 'pnpm.sh',
    label: 'pnpm',
    icon: 'terminal',
    code: 'pnpm dev',
  },
  {
    name: 'yarn.sh',
    label: 'yarn',
    icon: 'terminal',
    code: 'yarn dev',
  },
  {
    name: 'bun.sh',
    label: 'bun',
    icon: 'terminal',
    code: 'bun dev',
  },
]
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <MCodeGroup :files="install" sync-key="package-manager" />
    <MCodeGroup :files="run" sync-key="package-manager" />
  </div>
</template>
