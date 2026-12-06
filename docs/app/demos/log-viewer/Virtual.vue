<script setup lang="ts">
import { makeLogs } from './logs'

// 20,000 entries, a few hours of a busy app. Only the lines in view are in the page.
const entries = makeLogs(20_000, undefined, 300)
</script>

<template>
  <MCard flush class="w-full">
    <MLogViewer :entries="entries" title="20,000 entries" searchable :height="420" />
  </MCard>
</template>
