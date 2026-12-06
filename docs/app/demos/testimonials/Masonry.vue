<script setup lang="ts">
import { posts, quotes } from './people'
</script>

<template>
  <MTestimonials class="w-full" layout="masonry" look="cards" title="Wall of love" :items="[...quotes, ...posts]" />
</template>
