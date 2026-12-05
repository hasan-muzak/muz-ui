<script setup lang="ts">
import { ref } from 'vue'

const date = ref<string | null>('2026-12-17')
</script>

<template>
  <div class="mx-auto w-full grid max-w-xl gap-6 sm:grid-cols-2">
    <MDateField v-model="date" confirm label="Cancel and Apply" />
    <MDateField v-model="date" label="Own footer">
      <template #footer="{ text, clear, cancel }">
        <div class="flex items-center gap-2">
          <span class="me-auto text-xs text-on-surface-variant">{{ text || 'No date' }}</span>
          <MButton size="sm" variant="text" color="error" @click="clear(), cancel()">
            No date
          </MButton>
        </div>
      </template>
    </MDateField>
  </div>
</template>
