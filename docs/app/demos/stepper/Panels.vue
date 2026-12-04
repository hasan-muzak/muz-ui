<script setup lang="ts">
import { ref } from 'vue'

const done = ref(false)
const steps = [
  { value: 'domain', label: 'Domain' },
  { value: 'plan', label: 'Plan' },
  { value: 'review', label: 'Review' },
]
</script>

<template>
  <MStepper class="max-w-xl" linear :steps="steps" @finish="done = true">
    <template #panel="{ step, next, previous, isFirst, isLast }">
      <MTextField v-if="step.value === 'domain'" label="Domain" placeholder="example.com" />
      <MRadioGroup v-else-if="step.value === 'plan'" aria-label="Plan" :options="[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro' }]" />
      <p v-else class="text-sm">
        {{ done ? 'Your site is on its way.' : 'Everything is ready.' }}
      </p>
      <div class="mt-6 flex justify-between">
        <MButton variant="text" :disabled="isFirst" @click="previous">
          Back
        </MButton>
        <MButton :disabled="done" @click="next">
          {{ isLast ? 'Create site' : 'Next' }}
        </MButton>
      </div>
    </template>
  </MStepper>
</template>
