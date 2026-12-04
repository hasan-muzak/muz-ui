<script setup lang="ts">
import { NuxtLink } from '#components'
</script>

<template>
  <!-- `href` renders an anchor. -->
  <MButton href="https://m3.material.io" target="_blank" rel="noopener" trailing-icon="open_in_new">
    Anchor
  </MButton>

  <!-- `as` renders any element or component; unknown props such as `to` pass through. -->
  <MButton :as="NuxtLink" to="/components/icon" variant="tonal" trailing-icon="arrow_forward">
    Router link
  </MButton>
</template>
