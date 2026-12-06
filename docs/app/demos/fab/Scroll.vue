<script setup lang="ts">
import { useScroll } from '@vueuse/core'
import { ref, useTemplateRef, watch } from 'vue'

const list = useTemplateRef<HTMLElement>('list')
const { y, directions } = useScroll(list)
/** Folds while the list goes down, and comes back when it goes up or reaches the top. */
const extended = ref(true)
watch(y, () => {
  if (y.value < 8)
    extended.value = true
  else if (directions.bottom)
    extended.value = false
  else if (directions.top)
    extended.value = true
})

const mails = Array.from({ length: 24 }, (_, index) => ({
  from: [
    'Ada Lovelace',
    'Grace Hopper',
    'Alan Turing',
    'Katherine Johnson',
  ][index % 4],
  subject: [
    'Invoice 1042 is paid',
    'Release notes for 4.2',
    'Lunch on Friday?',
    'Review: table toolbar',
  ][index % 4],
}))
</script>

<template>
  <div class="relative w-full max-w-sm overflow-hidden rounded-lg border border-outline-variant">
    <ul ref="list" class="m-0 h-80 list-none overflow-y-auto p-0">
      <li v-for="(mail, index) in mails" :key="index" class="border-b border-outline-variant px-4 py-3 last:border-0">
        <div class="text-sm font-medium">
          {{ mail.from }}
        </div>
        <div class="text-xs text-on-surface-variant">
          {{ mail.subject }}
        </div>
      </li>
    </ul>
    <MFab icon="edit" label="Compose" :extended="extended" class="absolute end-4 bottom-4" />
  </div>
</template>
