<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'

const code = ref('')
const checking = ref(false)
const error = ref<string>()
const done = ref(false)
const field = useTemplateRef('field')

/** Stands for a request. The code is 123456. */
async function check(value: string) {
  checking.value = true
  error.value = undefined
  await new Promise(resolve => setTimeout(resolve, 1200))
  checking.value = false
  done.value = value === '123456'
  if (!done.value) {
    error.value = 'That is not the code. Try 123456.'
    field.value?.clear()
  }
}
</script>

<template>
  <p v-if="done" class="text-sm">
    Welcome back.
  </p>
  <MOtpField v-else ref="field" v-model="code" label="Code" :loading="checking" :error="error" @complete="check" />
</template>
