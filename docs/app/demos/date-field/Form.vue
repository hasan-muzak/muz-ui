<script setup lang="ts">
import { ref } from 'vue'

const sent = ref('')

function onSubmit(event: Event) {
  sent.value = JSON.stringify(Object.fromEntries(new FormData(event.target as HTMLFormElement)))
}
</script>

<template>
  <form class="mx-auto w-full flex max-w-64 flex-col gap-4" @submit.prevent="onSubmit">
    <MDateField name="start" label="First day" required />
    <MDateField name="month" unit="month" label="First month" />
    <div class="flex gap-2">
      <MButton type="submit">
        Send
      </MButton>
      <MButton type="reset" variant="text">
        Reset
      </MButton>
    </div>
    <p class="font-mono text-xs">
      {{ sent }}
    </p>
  </form>
</template>
