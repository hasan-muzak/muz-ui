<script setup lang="ts">
const radii = ['none', 'sm', 'lg', 'xl'] as const
</script>

<template>
  <MAccordion v-for="radius in radii" :key="radius" :radius="radius">
    <MAccordionItem :title="radius" content="The corners of the group." />
    <MAccordionItem title="Second" content="Another panel." />
  </MAccordion>
</template>
