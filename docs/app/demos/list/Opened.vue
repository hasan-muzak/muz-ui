<script setup>
import { ref } from 'vue'

const opened = ref(['storage'])
const items = [
  {
    value: 'compute',
    title: 'Compute',
    icon: 'memory',
    items: [
      { title: 'Workers' },
      { title: 'Containers' },
    ],
  },
  {
    value: 'storage',
    title: 'Storage',
    icon: 'database',
    items: [
      { title: 'Buckets' },
      { title: 'Queues' },
    ],
  },
]
</script>

<template>
  <div class="flex w-64 flex-col gap-3">
    <div class="flex gap-2">
      <MButton size="sm" variant="tonal" @click="opened = ['compute', 'storage']">
        Open all
      </MButton>
      <MButton size="sm" variant="text" @click="opened = []">
        Close all
      </MButton>
    </div>
    <MList v-model:opened="opened" :items="items" guides />
  </div>
</template>
