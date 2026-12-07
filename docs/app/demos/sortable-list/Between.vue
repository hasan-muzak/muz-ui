<script setup lang="ts">
import { ref } from 'vue'

const available = ref([
  { id: 'cpu', title: 'CPU' },
  { id: 'memory', title: 'Memory' },
  { id: 'disk', title: 'Disk' },
])
const shown = ref([
  { id: 'requests', title: 'Requests' },
  { id: 'errors', title: 'Errors' },
])
const last = ref('')
</script>

<template>
  <div class="grid max-w-xl gap-6 sm:grid-cols-2">
    <div class="flex flex-col gap-2">
      <span class="text-sm font-medium">Available</span>
      <MSortableList
        v-model="available"
        group="metrics"
        name="available"
        label="Available"
        size="sm"
        @move="move => last = `${move.item.title}: ${move.from.list} → ${move.to.list}`"
      />
    </div>
    <div class="flex flex-col gap-2">
      <span class="text-sm font-medium">On the dashboard</span>
      <MSortableList v-model="shown" group="metrics" name="shown" label="On the dashboard" size="sm" />
    </div>
    <p class="text-sm text-on-surface-variant sm:col-span-2">
      {{ last || 'Drag a metric from one list to the other.' }}
    </p>
  </div>
</template>
