<script setup>
import { createSnackbarQueue } from '@badelellc/ui'

const queue = createSnackbarQueue()

function show() {
  for (const step of ['First', 'Second', 'Third'])
    queue.show(`${step} message`)
}
</script>

<template>
  <MButton @click="show">
    Show 3
  </MButton>
  <MSnackbarHost :queue="queue" :max="1" :duration="2000" />
</template>
