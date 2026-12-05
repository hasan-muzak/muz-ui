<script setup lang="ts">
const data = [
  { page: '/pricing', views: 4820 },
  { page: '/', views: 4110 },
  { page: '/docs/getting-started', views: 2640 },
  { page: '/blog/what-we-learned-from-a-million-requests', views: 1380 },
  { page: '/changelog', views: 420 },
]
</script>

<template>
  <MBarChart
    class="max-w-xl"
    orientation="horizontal"
    show-values
    label="Top pages"
    :data="data"
    x="page"
    series="views"
    :y-axis="false"
    :grid="false"
  />
</template>
