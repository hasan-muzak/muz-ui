<script setup lang="ts">
import { cohorts, periods } from './cohorts'

const rows = cohorts(6)
const users = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
</script>

<template>
  <MCohortTable :rows="rows" :periods="periods" relative="size" size-label="Installs" size="lg" :summary="false" label="Retention with users" class="w-full">
    <template #cell="{ text, value }">
      <span class="flex flex-col leading-tight">
        <span>{{ text }}</span>
        <span class="text-[0.625rem] opacity-70">{{ users.format(value) }} users</span>
      </span>
    </template>
  </MCohortTable>
</template>
