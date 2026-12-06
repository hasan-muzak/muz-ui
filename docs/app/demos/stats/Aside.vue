<script setup lang="ts">
import { figures } from './figures'
</script>

<template>
  <MStats
    class="w-full"
    layout="aside"
    look="plain"
    title="Numbers we are proud of"
    description="Every figure is measured the same way, every month, and published on the status page."
    :items="figures"
  />
</template>
