<script setup lang="ts">
const steps = [
  { label: 'Account', description: 'Name and email' },
  { label: 'Workspace', description: 'Where you work' },
  { label: 'Invite', description: 'Optional' },
]
const step = ref(1)
</script>

<template>
  <MStepper
    v-model="step"
    :steps="steps"
    class="w-full"
    :ui="{
      label: 'uppercase tracking-wide',
      description: 'text-xs',
      number: 'font-semibold',
      indicatorIcon: '[--mz-icon-size:1rem]',
      progress: 'bg-success',
    }"
  />
</template>
