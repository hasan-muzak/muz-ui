<script setup lang="ts">
import { ref } from 'vue'

const price = ref<[number, number]>([200, 600])
const hours = ref<[number, number]>([9, 17])
</script>

<template>
  <div class="grid w-full max-w-sm gap-8">
    <MSlider v-model="price" label="Price" show-value :max="1000" :step="10" :format="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }" />
    <MSlider v-model="hours" label="Open" show-value :max="24" :min-distance="2" :format="hour => `${hour}:00`" description="At least two hours." />
  </div>
</template>
