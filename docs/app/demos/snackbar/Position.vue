<script setup>
import { createSnackbarQueue } from '@badelellc/ui'
import { ref } from 'vue'

const positions = [
  'top-start',
  'top',
  'top-end',
  'bottom-start',
  'bottom',
  'bottom-end',
]
const position = ref('top-end')
const queue = createSnackbarQueue()

function show(value) {
  position.value = value
  queue.show(`From the ${value}`, { closable: true })
}
</script>

<template>
  <div class="grid grid-cols-3 gap-2">
    <MButton v-for="value in positions" :key="value" variant="outlined" @click="show(value)">
      {{ value }}
    </MButton>
  </div>
  <MSnackbarHost :queue="queue" :position="position" />
</template>
