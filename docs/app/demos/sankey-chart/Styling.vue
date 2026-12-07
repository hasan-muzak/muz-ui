<script setup lang="ts">
import { visitors } from './data'
</script>

<template>
  <MSankeyChart
    :links="visitors"
    label="Where visitors go"
    :height="260"
    class="w-full"
    :ui="{
      node: '[rx:2]',
      link: 'opacity-20',
      labelName: 'uppercase tracking-wide text-[0.6875rem]',
      labelValue: 'font-medium text-on-surface',
      tooltip: 'px-4 py-3',
    }"
  >
    <template #label="{ node, text }">
      <span>{{ node.label ?? node.key }} · {{ text }}</span>
    </template>
  </MSankeyChart>
</template>
