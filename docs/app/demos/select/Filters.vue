<script setup lang="ts">
import { ref } from 'vue'

const status = ref('Active')
const sort = ref('Newest')
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <MSelect v-model="status" surface variant="text" size="sm" radius="full" prefix="Status:" aria-label="Status" class="w-auto min-w-36" :options="['Any', 'Active', 'Paused', 'Archived']" />
    <MSelect v-model="sort" surface variant="text" size="sm" radius="full" icon="sort" aria-label="Sort by" class="w-auto min-w-36" :options="['Newest', 'Oldest', 'Name']" />
  </div>
</template>
