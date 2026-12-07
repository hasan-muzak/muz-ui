<script setup lang="ts">
import { signups } from './steps'
</script>

<template>
  <div class="grid w-full max-w-xl gap-6">
    <MFunnelChart
      v-for="size in (['xs', 'sm', 'md', 'lg', 'xl'] as const)"
      :key="size"
      :steps="signups"
      :size="size"
      orientation="vertical"
      :label="`Size ${size}`"
    />
  </div>
</template>
