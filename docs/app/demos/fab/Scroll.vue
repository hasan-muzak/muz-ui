<script setup lang="ts">
import { useTemplateRef } from 'vue'

const list = useTemplateRef<HTMLElement>('list')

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
    <!-- The list is beside the FABs, not around them, so it is named. In a page it is found. -->
    <MFab icon="filter_list" size="sm" variant="surface" aria-label="Filter" scroll="hide" :scroll-target="list ?? undefined" position="bottom-start" absolute />
    <MFab icon="edit" label="Compose" scroll="fold" :scroll-target="list ?? undefined" position="bottom-end" absolute />
  </div>
</template>
