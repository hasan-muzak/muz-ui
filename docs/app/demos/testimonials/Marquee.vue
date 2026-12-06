<script setup lang="ts">
import { posts, quotes } from './people'
</script>

<template>
  <MTestimonials class="w-full" layout="marquee" look="cards" :height="480" :items="[...quotes, ...posts]" />
</template>
