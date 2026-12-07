<script setup lang="ts">
import type { ContributionDay } from '@badelellc/ui'
import { ref } from 'vue'
import { commits } from './commits'

const data = commits('2026-12-07', 120)
const chosen = ref<ContributionDay>()
</script>

<template>
  <div class="flex flex-col gap-3">
    <MContributionGraph :data="data" from="2026-08-10" label="Commits since August" @select="chosen = $event" />
    <p class="text-sm text-on-surface-variant">
      <template v-if="chosen">
        {{ chosen.date }}: {{ chosen.value }} commits
      </template>
      <template v-else>
        Click a day, or choose one with the arrow keys and Enter.
      </template>
    </p>
  </div>
</template>
