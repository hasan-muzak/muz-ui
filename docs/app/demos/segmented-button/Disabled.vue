<script setup lang="ts">
import { ref } from 'vue'

const plan = ref('team')
</script>

<template>
  <div class="grid justify-items-start gap-4">
    <MSegmentedButton
      v-model="plan"
      aria-label="Plan"
      :options="[{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'enterprise', label: 'Enterprise', disabled: true }]"
    />
    <MSegmentedButton
      model-value="team"
      disabled
      aria-label="Plan"
      :options="[{ value: 'free', label: 'Free' }, { value: 'team', label: 'Team' }, { value: 'enterprise', label: 'Enterprise' }]"
    />
  </div>
</template>
