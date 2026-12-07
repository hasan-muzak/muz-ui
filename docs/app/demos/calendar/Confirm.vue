<script setup lang="ts">
import type { DateRange } from '@badelellc/ui'
import { formatDateRange } from '@badelellc/ui'
import { ref } from 'vue'

const stay = ref<DateRange | null>(['2026-12-09', '2026-12-13'])
const price = 89
</script>

<template>
  <div class="flex flex-wrap justify-center gap-6">
    <MCalendar v-model="stay" selection="range" confirm bordered />

    <MCalendar v-model="stay" selection="range" confirm bordered>
      <template #summary="{ count }">
        {{ count - 1 }} nights · €{{ (count - 1) * price }}
      </template>
      <template #actions="{ changed, apply, clear }">
        <MButton size="sm" variant="text" color="error" @click="clear">
          Clear
        </MButton>
        <MButton size="sm" icon="check" :disabled="!changed" @click="apply">
          Book
        </MButton>
      </template>
    </MCalendar>

    <p class="w-full text-center text-xs">
      {{ formatDateRange(stay, 'en') || 'Nothing' }}
    </p>
  </div>
</template>
