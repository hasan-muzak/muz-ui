<script setup lang="ts">
import { world } from '@badelellc/ui/geo'
</script>

<template>
  <MCardGroup :columns="{ base: 1, lg: 2 }" class="w-full">
    <MCard title="Loading" title-variant="label">
      <MGeoChart :geo="world" :data="null" loading label="Visitors by country" />
    </MCard>
    <MCard title="Empty" title-variant="label">
      <MGeoChart :geo="world" :data="[]" empty-text="No visitors this week" label="Visitors by country" />
    </MCard>
  </MCardGroup>
</template>
