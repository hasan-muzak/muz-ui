<script setup lang="ts">
import { world } from '@badelellc/ui/geo'
import { visitors } from './visitors'
</script>

<template>
  <MCardGroup :columns="{ base: 1, lg: 2 }" class="w-full">
    <MCard title="Linear, a gradient" title-variant="label">
      <MGeoChart :geo="world" :data="visitors" data-key="country" value="visitors" label="Visitors by country" />
    </MCard>
    <MCard title="Logarithmic, in 5 steps" title-variant="label">
      <MGeoChart :geo="world" :data="visitors" data-key="country" value="visitors" scale="log" :steps="5" label="Visitors by country" />
    </MCard>
    <MCard title="Quantile, as many countries in each step" title-variant="label">
      <MGeoChart :geo="world" :data="visitors" data-key="country" value="visitors" scale="quantile" label="Visitors by country" />
    </MCard>
    <MCard title="Steps without a legend" title-variant="label">
      <MGeoChart :geo="world" :data="visitors" data-key="country" value="visitors" scale="quantile" :steps="4" :legend="false" color="secondary" label="Visitors by country" />
    </MCard>
  </MCardGroup>
</template>
