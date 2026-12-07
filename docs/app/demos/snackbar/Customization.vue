<script setup>
import { createSnackbarQueue } from '@badelellc/ui'

const queue = createSnackbarQueue()
const people = ['Ada Lovelace', 'Alan Turing', 'Grace Hopper']

function invite() {
  for (const name of people) {
    queue.show({
      title: name,
      description: 'joined the workspace',
      data: {
        initials: name.replace(/[^A-Z]/g, ''),
      },
    })
  }
}
</script>

<template>
  <MButton @click="invite">
    Invite
  </MButton>
  <MSnackbarHost :queue="queue" position="bottom-end">
    <template #icon="{ snackbar: { data } }">
      <span class="flex size-6 items-center justify-center rounded-full bg-inverse-primary text-[0.625rem] font-medium text-inverse-surface">{{ data.initials }}</span>
    </template>
  </MSnackbarHost>
</template>
