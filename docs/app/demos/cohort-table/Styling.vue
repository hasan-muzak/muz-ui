<script setup lang="ts">
import { ref } from 'vue'
import { cohorts, periods } from './cohorts'

const rows = cohorts(6)
const loading = ref(true)
</script>

<template>
  <MCard title="Retention" title-variant="label" flush class="w-full">
    <template #actions>
      <MSwitch v-model="loading" label="Loading" />
    </template>
    <!-- `progress*` reaches the bar that shows while it loads. -->
    <MCohortTable
      :rows="rows"
      :periods="periods"
      :loading="loading"
      label="Retention by week of install"
      :ui="{
        th: 'text-[0.6875rem] tracking-wide uppercase',
        label: 'font-semibold',
        cell: 'font-medium',
        progressBar: 'bg-tertiary',
      }"
    />
  </MCard>
</template>
