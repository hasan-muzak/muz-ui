<script setup lang="ts">
import { ref } from 'vue'

const cities = [
  'Adana',
  'Ankara',
  'Antalya',
  'Bursa',
  'Diyarbakır',
  'Eskişehir',
  'Gaziantep',
  'İstanbul',
  'İzmir',
  'Konya',
  'Muğla',
  'Şanlıurfa',
  'Trabzon',
]
const city = ref<string | null>('İzmir')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MAutocomplete v-model="city" label="City" :options="cities" />
    <p class="text-body-sm text-on-surface-variant">
      {{ city ?? 'null' }}
    </p>
  </div>
</template>
