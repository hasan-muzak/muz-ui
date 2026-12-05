<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>(null)
</script>

<template>
  <div class="mx-auto w-full grid max-w-xl gap-6 sm:grid-cols-2">
    <MTimeField v-model="time" label="Appointment" description="9 AM to 5:30 PM" min="09:00" max="17:30" :step="15" />
    <MTimeField v-model="time" label="Without a footer" :confirm="false" :hour12="false" />
    <MTimeField label="With seconds" seconds model-value="14:30:15" />
    <MTimeField label="Turkish" locale="tr" model-value="14:30" />
  </div>
</template>
