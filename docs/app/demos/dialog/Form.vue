<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const name = ref('')
</script>

<template>
  <MDialog v-model:open="open" title="New project">
    <template #trigger>
      <MButton icon="add">
        New project
      </MButton>
    </template>
    <form id="new-project" class="flex flex-col gap-1" @submit.prevent="open = false">
      <label for="project-name" class="text-xs">Name</label>
      <input id="project-name" v-model="name" required class="rounded-sm border border-outline px-2 py-1.5">
    </form>
    <template #actions="{ close }">
      <MButton @click="close">
        Cancel
      </MButton>
      <MButton type="submit" form="new-project" variant="filled">
        Create
      </MButton>
    </template>
  </MDialog>
</template>
