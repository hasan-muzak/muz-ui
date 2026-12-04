<script setup lang="ts">
import { ref } from 'vue'

const names = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]
const days = ref(['Monday', 'Wednesday', 'Friday'])
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MSelect v-model="days" multiple label="Days" :options="names" />
    <MSelect v-model="days" multiple tags label="Days" :options="names" />
    <MSelect v-model="days" multiple tags :max-tags="2" select-all-label="All days" label="Days" :options="names" />
  </div>
</template>
