<script setup lang="ts">
import type { BarListItem } from '@badelellc/ui'
import { world } from '@badelellc/ui/geo'
import { countryNames, visitors } from './visitors'

/** The country that is pointed at, on the map or in the list. */
const active = ref<string | number | null>(null)

const top: BarListItem[] = [...visitors]
  .sort((a, b) => b.visitors - a.visitors)
  .slice(0, 8)
  .map(row => ({ key: row.country, label: countryNames[row.country] ?? row.country, value: row.visitors }))
</script>

<template>
  <MCard title="Visitors" title-variant="label" info="Unique visitors of the last 7 days, by the country of their address." class="w-full">
    <!-- Side by side where there is room, the list below the map where there is not. -->
    <div class="@container">
      <div class="grid gap-6 @2xl:grid-cols-[minmax(0,1fr)_16rem] @2xl:items-center">
        <MGeoChart
          v-model:active="active"
          :geo="world"
          :data="visitors"
          data-key="country"
          value="visitors"
          name="Visitors"
          scale="log"
          :legend="false"
          label="Visitors by country"
        />
        <MBarList v-model:active="active" :items="top" />
      </div>
    </div>
  </MCard>
</template>
