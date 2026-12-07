<script setup lang="ts">
import { signups } from './steps'

const steps = signups.map((step, index) => index === 0
  ? {
      ...step,
      ui: { label: 'text-primary' },
    }
  : step)
</script>

<template>
  <!-- A step's own `ui` comes after the funnel's. -->
  <MFunnelChart
    :steps="steps"
    label="Signups"
    radius="md"
    class="w-full max-w-xl"
    :ui="{
      plot: 'gap-x-4',
      label: 'font-medium text-on-surface',
      value: 'text-lg/6 font-semibold',
      conversion: 'text-error',
      track: 'bg-transparent',
      dropped: 'bg-[repeating-linear-gradient(45deg,var(--mz-series)_0_0.25rem,transparent_0.25rem_0.5rem)] opacity-30',
      tooltip: 'px-4 py-3',
      tooltipTotal: 'text-primary',
    }"
  />
</template>
