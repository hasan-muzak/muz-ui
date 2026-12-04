<script setup lang="ts">
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <MAccordion v-for="size in sizes" :key="size" :size="size" model-value="a">
    <MAccordionItem value="a" icon="straighten" :title="size" content="The panel follows the size." />
    <MAccordionItem value="b" icon="straighten" title="Second" content="Another panel." />
  </MAccordion>
</template>
