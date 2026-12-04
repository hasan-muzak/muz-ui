<script setup lang="ts">
import { ref } from 'vue'

const statuses = [
  { value: 'open', label: 'Open', dot: 'bg-info' },
  { value: 'progress', label: 'In progress', dot: 'bg-warning' },
  { value: 'done', label: 'Done', dot: 'bg-success' },
]
const status = ref('progress')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MSelect v-model="status" label="Status" :options="statuses">
      <template #selection="{ options }">
        <span class="me-2 inline-block size-2 rounded-full" :class="options[0]!.dot as string" />{{ options[0]!.label }}
      </template>
      <template #option="{ option }">
        <span class="size-2 shrink-0 rounded-full" :class="option.dot as string" />
        <span class="truncate">{{ option.label }}</span>
      </template>
      <template #footer>
        <MButton variant="text" size="sm" icon="settings" block>
          Edit statuses
        </MButton>
      </template>
    </MSelect>
  </div>
</template>
