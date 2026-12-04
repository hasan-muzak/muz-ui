<script setup lang="ts">
import { ref } from 'vue'

const name = ref('Roadmap')
const draft = ref('')
const open = ref(false)

function edit() {
  draft.value = name.value
}
function save() {
  name.value = draft.value
  open.value = false
}
</script>

<template>
  <MPopover v-model:open="open" size="md" align="start">
    <template #trigger>
      <MButton variant="text" trailing-icon="edit" @click="edit">
        {{ name }}
      </MButton>
    </template>
    <form class="flex gap-2" @submit.prevent="save">
      <input v-model="draft" aria-label="Name" class="min-w-0 grow rounded-sm border border-outline bg-transparent px-3 text-sm focus-ring">
      <MButton type="submit" variant="filled">
        Save
      </MButton>
    </form>
  </MPopover>
</template>
