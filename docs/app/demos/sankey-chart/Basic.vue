<script setup lang="ts">
import { visitors } from './data'
</script>

<template>
  <MSankeyChart :links="visitors" label="Where visitors go" class="w-full" />
</template>
