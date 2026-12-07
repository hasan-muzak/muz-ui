<script setup lang="ts">
import { ref } from 'vue'

const view = ref('list')
const align = ref('start')
</script>

<template>
  <div class="grid justify-items-start gap-4">
    <MSegmentedButton
      v-model="view"
      required
      aria-label="View"
      :options="[{ value: 'list', label: 'List', icon: 'view_list' }, { value: 'grid', label: 'Grid', icon: 'grid_view' }, { value: 'map', label: 'Map', icon: 'map' }]"
    />
    <MSegmentedButton
      v-model="align"
      required
      aria-label="Alignment"
      :options="[{ value: 'start', icon: 'format_align_left', ariaLabel: 'Left' }, { value: 'center', icon: 'format_align_center', ariaLabel: 'Centre' }, { value: 'end', icon: 'format_align_right', ariaLabel: 'Right' }]"
    />
  </div>
</template>
