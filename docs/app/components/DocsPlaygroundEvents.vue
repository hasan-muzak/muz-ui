<script setup lang="ts">
import type { EventMeta } from '~~/shared/meta'
import type { LoggedEvent } from '~/utils/playground'

/** The events the component in the playground has emitted, newest first. */
const props = defineProps<{
  entries: LoggedEvent[]
  /** The events that are listened to, shown while nothing has been emitted. */
  events: EventMeta[]
}>()

const emit = defineEmits<{ clear: [] }>()
</script>

<template>
  <div class="flex items-center gap-2 px-2 pb-1">
    <span class="grow text-xs text-on-surface-variant">
      {{ props.entries.length ? `${props.entries.length} emitted` : 'Use the component to see its events' }}
    </span>
    <MButton size="xs" variant="text" color="secondary" icon="block" :disabled="props.entries.length === 0" @click="emit('clear')">
      Clear
    </MButton>
  </div>

  <div v-if="props.entries.length === 0" class="flex flex-col gap-2 px-2 py-4">
    <p v-if="props.events.length === 0" class="text-center text-xs text-on-surface-variant">
      This component declares no events.
    </p>
    <template v-else>
      <span class="text-[0.6875rem] text-on-surface-variant">Listening to</span>
      <ul class="flex flex-wrap gap-1">
        <li
          v-for="event in props.events"
          :key="event.name"
          class="rounded-xs bg-surface-container-high px-1.5 py-0.5 font-mono text-[0.6875rem] text-on-surface-variant"
          :title="event.description || event.type"
        >
          @{{ event.name }}
        </li>
      </ul>
    </template>
  </div>

  <ol v-else aria-live="polite" aria-label="Emitted events" class="flex flex-col font-mono text-[0.6875rem]">
    <li v-for="entry in props.entries" :key="entry.id" class="flex flex-col gap-0.5 border-b border-outline-variant px-2 py-1.5 last:border-b-0">
      <div class="flex items-center gap-2">
        <span class="font-medium text-primary">@{{ entry.name }}</span>
        <span class="ms-auto tabular-nums text-on-surface-variant">{{ entry.time }}</span>
      </div>
      <code v-if="entry.payload" class="line-clamp-3 break-all text-on-surface">{{ entry.payload }}</code>
    </li>
  </ol>
</template>
