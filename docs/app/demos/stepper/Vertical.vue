<script setup lang="ts">
import { ref } from 'vue'

const step = ref('install')
const steps = [
  { value: 'create', label: 'Create a project', description: 'About a minute' },
  { value: 'install', label: 'Install the package', description: 'About two minutes' },
  { value: 'connect', label: 'Connect your app', description: 'Optional' },
]
</script>

<template>
  <MStepper v-model="step" class="max-w-sm" orientation="vertical" :steps="steps">
    <template #panel="{ next, previous, isFirst, isLast }">
      <p class="text-xs text-on-surface-variant">
        What to do in this step, in one or two sentences.
      </p>
      <div class="mt-3 flex gap-2">
        <MButton size="sm" @click="next">
          {{ isLast ? 'Finish' : 'Continue' }}
        </MButton>
        <MButton v-if="!isFirst" size="sm" variant="text" @click="previous">
          Back
        </MButton>
      </div>
    </template>
  </MStepper>
</template>
