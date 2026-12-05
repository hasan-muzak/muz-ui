<script setup lang="ts">
const data = [
  '/',
  '/pricing',
  '/docs',
  '/blog',
  '/changelog',
  '/about',
  '/careers',
  '/contact',
  '/terms',
  '/privacy',
].map((page, index) => ({
  page,
  views: Math.round(5200 / (index + 1)),
}))
</script>

<template>
  <MDonutChart :max="5" label="Top pages" :data="data" x="page" series="views" />
</template>
