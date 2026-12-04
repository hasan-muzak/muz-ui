<script setup lang="ts">
import { ref } from 'vue'

const amount = ref<number | null>(120)
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MNumberField v-model="amount" label="Amount" :max="100" :clamp="false" :error="amount !== null && amount > 100 ? 'You have 100 left.' : undefined" />
  </div>
</template>
