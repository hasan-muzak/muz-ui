<script setup lang="ts">
import type { CohortCell } from '@badelellc/ui'
import { cohorts, periods } from './cohorts'

const rows = cohorts(8)
const picked = ref<CohortCell>()
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MCohortTable :rows="rows" :periods="periods" relative="first" label="Retention" @select="cell => picked = cell" />
    <p class="text-xs text-on-surface-variant">
      {{ picked ? `${picked.row.label}, ${picked.period.label}: ${picked.text} (${picked.value.toLocaleString('en')} users)` : 'Click a value, or move with the arrows and press Enter.' }}
    </p>
  </div>
</template>
