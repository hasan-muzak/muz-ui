<script setup lang="ts">
import { ref } from 'vue'

const sent = ref<string>()
const options = [
  { value: 'price', label: 'Too expensive' },
  { value: 'features', label: 'Something is missing' },
  { value: 'other', label: 'Something else' },
]

function submit(event: Event): void {
  const data = new FormData(event.target as HTMLFormElement)
  sent.value = `reason=${data.get('reason')}`
}
</script>

<template>
  <form class="flex flex-col items-start gap-4" @submit.prevent="submit">
    <MRadioGroup name="reason" label="Why are you leaving?" required :options="options" />
    <div class="flex gap-2">
      <MButton type="submit">Send</MButton>
      <MButton type="reset" variant="text">Reset</MButton>
    </div>
    <p class="text-xs text-on-surface-variant">
      {{ sent ?? 'Nothing sent yet' }}
    </p>
  </form>
</template>
