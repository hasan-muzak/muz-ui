<script setup lang="ts">
import { visitors } from './data'
</script>

<template>
  <div class="grid w-full gap-8">
    <MSankeyChart :links="visitors" label="Thin nodes" link-color="neutral" :node-width="4" :node-gap="20" :height="240" :show-values="false" />
    <MSankeyChart :links="visitors" label="Thick nodes" :node-width="24" :node-gap="4" :height="240" size="sm" />
  </div>
</template>
