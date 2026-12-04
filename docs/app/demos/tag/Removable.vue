<script setup lang="ts">
import { ref } from 'vue'

const tags = ref(['Design', 'Research', 'Mobile', 'Q3'])
</script>

<template>
  <MTagGroup v-model:tags="tags" removable aria-label="Labels" />
  <MButton v-if="tags.length < 4" variant="text" size="sm" @click="tags = ['Design', 'Research', 'Mobile', 'Q3']">
    Reset
  </MButton>
</template>
