<script setup lang="ts">
import { files } from './files'

const items = files.map(item => item.value === 'config'
  ? {
      ...item,
      ui: { label: 'font-mono text-tertiary', icon: 'text-tertiary' },
    }
  : item)
</script>

<template>
  <!-- An item's own `ui` comes after the tree's. -->
  <MTree
    guides
    checkable
    :items="items"
    :expanded="['app', 'components']"
    aria-label="Files"
    class="max-w-sm"
    :ui="{
      tree: 'gap-0',
      row: 'rounded-pill',
      guide: 'border-primary/30',
      toggleIcon: 'text-primary',
      checkboxControl: 'rounded-full',
      label: 'tracking-wide',
      badge: 'rounded-pill bg-primary-container px-1.5 text-on-primary-container',
      rippleWave: 'opacity-0',
    }"
  />
</template>
