<script setup lang="ts">
import type { SankeyChartSelection } from '@badelellc/ui'
import { visitors } from './data'

const active = ref<string | number | null>(null)
const chosen = ref<SankeyChartSelection>()
</script>

<template>
  <div class="grid w-full gap-3">
    <MSankeyChart
      v-model:active="active"
      :links="visitors"
      label="Where visitors go"
      :height="260"
      @select="chosen = $event"
    />
    <p class="text-sm text-on-surface-variant">
      Pointed at: <strong class="text-on-surface">{{ active ?? 'nothing' }}</strong>
      · Chosen: <strong class="text-on-surface">{{ chosen?.node ? chosen.node.key : chosen?.link ? `${chosen.link.source} → ${chosen.link.target}` : 'nothing' }}</strong>
    </p>
  </div>
</template>
