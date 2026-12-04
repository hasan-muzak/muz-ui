<script setup lang="ts">
const variants = [
  'outlined',
  'tonal',
  'elevated',
  'text',
] as const
</script>

<template>
  <MAccordion v-for="variant in variants" :key="variant" :variant="variant" model-value="a">
    <MAccordionItem value="a" :title="variant" content="The open panel." />
    <MAccordionItem value="b" title="Second" content="Another panel." />
  </MAccordion>
</template>
