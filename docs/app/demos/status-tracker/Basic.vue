<script setup lang="ts">
import { uptime } from './uptime'

const items = uptime()
</script>

<template>
  <MStatusTracker
    :items="items"
    title="API"
    summary="99.95% uptime"
    start="90 days ago"
    end="Today"
    class="max-w-2xl"
  />
</template>
