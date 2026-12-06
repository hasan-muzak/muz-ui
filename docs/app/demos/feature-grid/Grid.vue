<script setup lang="ts">
import { features } from './features'
</script>

<template>
  <MFeatureGrid
    class="w-full"
    title="Everything a service needs"
    description="Fast, private and dependable, without a page of settings."
    :items="features"
    inline
  />
</template>
