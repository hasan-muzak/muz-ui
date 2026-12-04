<script setup lang="ts">
import { ref } from 'vue'

const tags = ref(['No', 'animation', 'here', 'at', 'all'])
</script>

<template>
  <MTagGroup v-model:tags="tags" removable disable-animation aria-label="Words" />
</template>
