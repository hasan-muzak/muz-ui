<script setup lang="ts">
import { ref } from 'vue'

const start = ref<string | null>('2026-12-17T14:30')
const moment = ref<string | null>('2026-12-17T11:30:00.000Z')
</script>

<template>
  <div class="mx-auto w-full grid max-w-2xl gap-6 sm:grid-cols-2">
    <MDateField v-model="start" time label="Starts" />
    <MDateField v-model="start" time clock="dial" label="With a dial" />
    <MDateField v-model="moment" time time-zone="Europe/Istanbul" label="In Istanbul" />
    <MDateField v-model="moment" time time-zone="America/New_York" label="In New York" />
    <p class="font-mono text-xs sm:col-span-2">
      {{ start }} · {{ moment }}
    </p>
  </div>
</template>
