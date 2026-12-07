<script setup lang="ts">
import { notes } from './notes'

const items = notes()
</script>

<template>
  <MNotifications
    :items="items"
    inline
    :ui="{
      root: 'max-h-96 rounded-lg',
      title: 'text-base',
      item: 'py-4',
      itemTitle: 'text-primary',
      dot: 'bg-error',
      tabsIndicator: 'bg-tertiary',
      tabBadge: 'bg-tertiary-container text-on-tertiary-container',
    }"
  />
</template>
