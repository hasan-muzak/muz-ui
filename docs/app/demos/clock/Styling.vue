<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>('15:30')
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <MClock v-model="time" bordered :ui="{ option: 'font-mono', column: 'gap-1' }" />
    <MClock v-model="time" variant="dial" bordered :ui="{ digits: 'text-primary', hand: 'bg-tertiary' }" />
  </div>
</template>
