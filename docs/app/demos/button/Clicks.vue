<script setup lang="ts">
const count = ref(0)
</script>

<template>
  <MButton icon="add" @click="count++">
    Clicked {{ count }} times
  </MButton>
  <MButton variant="text" :disabled="count === 0" @click="count = 0">
    Reset
  </MButton>
</template>
