<script setup lang="ts">
import type { TreemapSelection } from '@badelellc/ui'
import { bundle } from './data'

const active = ref<string | number | null>(null)
const chosen = ref<TreemapSelection>()
</script>

<template>
  <div class="grid w-full gap-3">
    <MTreemap
      v-model:active="active"
      :data="bundle"
      label="Bundle size"
      :height="260"
      @select="chosen = $event"
    />
    <p class="text-sm text-on-surface-variant">
      Pointed at: <strong class="text-on-surface">{{ active ?? 'nothing' }}</strong>
      · Chosen: <strong class="text-on-surface">{{ chosen ? [chosen.group?.label, chosen.item.label].filter(Boolean).join(' / ') : 'nothing' }}</strong>
    </p>
  </div>
</template>
