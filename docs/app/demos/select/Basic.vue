<script setup lang="ts">
import { ref } from 'vue'

const plans = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'team', label: 'Team' },
  { value: 'enterprise', label: 'Enterprise', disabled: true },
]
const plan = ref<string | null>(null)
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MSelect v-model="plan" label="Plan" :options="plans" />
    <p class="text-body-sm text-on-surface-variant">
      {{ plan ?? 'null' }}
    </p>
  </div>
</template>
