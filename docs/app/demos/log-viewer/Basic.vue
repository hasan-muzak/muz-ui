<script setup lang="ts">
import { makeLogs } from './logs'

const entries = makeLogs(300)
</script>

<template>
  <MCard flush class="w-full">
    <MLogViewer :entries="entries" title="Query results" searchable :height="420" />
  </MCard>
</template>
