<script setup>
import { ref } from 'vue'

const region = ref('fra')
</script>

<template>
  <MList v-model="region" class="w-64" aria-label="Region">
    <MListItem value="fra" title="Frankfurt" description="12 ms" icon="dns" />
    <MListItem value="iad" title="Washington" description="96 ms" icon="dns" />
    <MListItem value="sin" title="Singapore" description="168 ms" icon="dns" />
  </MList>
</template>
