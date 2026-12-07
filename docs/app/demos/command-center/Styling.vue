<script setup lang="ts">
import { groups } from './commands'
</script>

<template>
  <MCommandCenter
    :groups="groups"
    inline
    :ui="{
      results: 'max-h-80',
      header: 'bg-surface-container',
      groupLabel: 'uppercase tracking-wide',
      itemTitle: 'font-medium',
      itemIcon: 'text-primary',
      hint: 'text-tertiary',
      hintKbd: 'border-tertiary',
      clearIcon: 'text-error',
    }"
  />
</template>
