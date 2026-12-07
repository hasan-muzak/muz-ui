<script setup lang="ts">
import { formatDate } from '@badelellc/ui'
import { ref } from 'vue'

const date = ref<string | null>('2026-12-17')
const open = ref(false)
</script>

<template>
  <MPopover v-model:open="open" align="start" size="auto" class="max-w-none" :ui="{ body: 'p-0' }" aria-label="Choose a date">
    <template #trigger>
      <MButton variant="outlined" icon="calendar_month">
        {{ formatDate(date, 'en') || 'Pick a date' }}
      </MButton>
    </template>
    <MCalendar v-model="date" @select="open = false" />
  </MPopover>
</template>
