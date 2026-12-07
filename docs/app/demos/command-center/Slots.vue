<script setup lang="ts">
import { actions, pages } from './commands'

const meetings = [
  { name: 'Ada Lovelace', time: '9:00 · 30 min' },
  { name: 'Grace Hopper', time: '10:00 · 30 min' },
  { name: 'Alan Turing', time: '11:30 · 1 h' },
]
</script>

<template>
  <MCommandCenter :groups="[pages, actions]" inline :ui="{ results: 'max-h-104' }">
    <template #before="{ search }">
      <div v-if="!search" class="flex gap-2 overflow-x-auto px-4 pt-3 pb-1">
        <div v-for="meeting in meetings" :key="meeting.name" class="flex min-w-40 flex-col items-center gap-1 rounded-md border border-outline-variant p-3 text-center">
          <MAvatar :name="meeting.name" size="md" />
          <span class="text-sm font-medium">{{ meeting.name }}</span>
          <span class="text-xs text-on-surface-variant">{{ meeting.time }}</span>
        </div>
      </div>
    </template>
    <template #footer>
      <MButton variant="text" size="sm" trailing-icon="open_in_new" href="#">
        Help center
      </MButton>
    </template>
  </MCommandCenter>
</template>
