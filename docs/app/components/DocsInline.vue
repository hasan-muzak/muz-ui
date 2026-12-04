<script setup lang="ts">
/** Text from a doc comment: `backticks` become inline code. */
const props = defineProps<{ text: string }>()
const parts = computed(() => props.text.split('`').map((text, index) => ({ text, code: index % 2 === 1 })))
</script>

<template>
  <template v-for="(part, index) in parts" :key="index">
    <code v-if="part.code">{{ part.text }}</code>
    <template v-else>
      {{ part.text }}
    </template>
  </template>
</template>
