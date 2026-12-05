<script setup lang="ts">
import { cohorts, periods } from './cohorts'

const rows = cohorts()
const scale = ref<'table' | 'period'>('table')
</script>

<template>
  <MCard title="Retention" title-variant="label" flush class="w-full">
    <template #actions>
      <MChipGroup v-model="scale" required size="sm" aria-label="Colours compare">
        <MChip value="table" label="Whole table" />
        <MChip value="period" label="Each day" />
      </MChipGroup>
    </template>
    <MCohortTable :rows="rows" :periods="periods" relative="size" :scale="scale" size-label="Installs" legend label="Retention by week of install" class="pb-(--mz-card-pad)" />
  </MCard>
</template>
