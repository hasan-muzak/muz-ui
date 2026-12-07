<script setup lang="ts">
import { ref } from 'vue'

const range = ref('week')
const view = ref('grid')
</script>

<template>
  <div class="flex flex-col items-start gap-4">
    <MSegmentedButton
      v-model="range"
      variant="tonal"
      color="primary"
      radius="full"
      required
      :checked-icon="false"
      aria-label="Range"
      :options="[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'year', label: 'Year' }]"
    />
    <MSegmentedButton
      v-model="view"
      variant="tonal"
      color="primary"
      radius="full"
      required
      aria-label="View"
      :options="[{ value: 'list', label: 'List', icon: 'view_list' }, { value: 'grid', label: 'Grid', icon: 'grid_view' }, { value: 'board', label: 'Board', icon: 'view_kanban' }]"
    />
  </div>
</template>
