<script setup lang="ts">
import type { CommandItem } from '@badelellc/ui'
import { groups } from './commands'

const open = ref(false)
const chosen = ref('')
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <MButton variant="outlined" icon="search" @click="open = true">
      Search
      <template #trailing>
        <MKbd keys="mod+k" size="sm" />
      </template>
    </MButton>
    <MCommandCenter v-model:open="open" :groups="groups" @select="(item: CommandItem) => chosen = item.label" />
    <p class="text-sm text-on-surface-variant">
      {{ chosen ? `Chose: ${chosen}` : 'Press the button, or ⌘K / Ctrl+K anywhere on this page.' }}
    </p>
  </div>
</template>
