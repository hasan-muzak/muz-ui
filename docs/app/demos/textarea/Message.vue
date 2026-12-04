<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const sent = ref('')

function send() {
  sent.value = text.value
  text.value = ''
}
function onEnter(event: KeyboardEvent) {
  // This Enter belongs to an input method.
  if (event.isComposing)
    return
  event.preventDefault()
  if (text.value.trim())
    send()
}
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextarea v-model="text" aria-label="Message" placeholder="Write a message" :rows="1" :max-rows="6" radius="xl" size="lg" :ui="{ trailing: 'self-end' }" @keydown.enter.exact="onEnter">
      <template #trailing>
        <MButton variant="filled" radius="full" icon="arrow_upward" aria-label="Send" :disabled="!text.trim()" @click="send" />
      </template>
    </MTextarea>
    <p class="text-body-sm text-on-surface-variant">
      {{ sent ? `Sent: ${sent}` : 'Enter sends, Shift and Enter starts a line.' }}
    </p>
  </div>
</template>
