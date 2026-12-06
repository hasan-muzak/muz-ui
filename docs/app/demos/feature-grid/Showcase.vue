<script setup lang="ts">
import { features } from './features'

const active = ref(0)
const items = features.slice(0, 4)
</script>

<template>
  <MFeatureGrid v-model:active="active" layout="showcase" :items="items" bordered class="w-full">
    <template #media="{ item }">
      <div class="flex size-full min-h-64 flex-col items-center justify-center gap-3 p-8 text-center">
        <MIcon :name="item.icon ?? 'star'" class="text-tone [--mz-icon-size:3rem]" />
        <p class="max-w-xs text-sm/6 text-on-surface-variant">
          The panel of “{{ item.title }}”: a picture, a chart or a demo.
        </p>
      </div>
    </template>
  </MFeatureGrid>
</template>
