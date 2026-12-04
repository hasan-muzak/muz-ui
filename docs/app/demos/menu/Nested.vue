<script setup>
import { ref } from 'vue'

const confirm = ref(false)
</script>

<template>
  <MDialog title="Project settings" description="The menu works inside a dialog, and can open another one.">
    <template #trigger>
      <MButton>Open dialog</MButton>
    </template>
    <MMenu>
      <template #trigger>
        <MButton variant="outlined" trailing-icon="arrow_drop_down">
          More
        </MButton>
      </template>
      <MListItem title="Rename" icon="edit" />
      <MListItem title="Delete" icon="delete" color="error" @click="confirm = true" />
    </MMenu>
    <MDialog v-model:open="confirm" size="sm" title="Delete the project?">
      <template #actions="{ close }">
        <MButton @click="close">
          Cancel
        </MButton>
      </template>
    </MDialog>
  </MDialog>
</template>
