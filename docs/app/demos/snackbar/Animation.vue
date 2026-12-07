<script setup>
import { createSnackbarQueue } from '@badelellc/ui'

const queue = createSnackbarQueue()
</script>

<template>
  <MButton @click="queue.show('Here at once')">
    Show
  </MButton>
  <MSnackbarHost :queue="queue" disable-animation />
</template>
