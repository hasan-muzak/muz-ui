<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(true)
const saving = ref(false)
function save(): void {
  saving.value = true
  setTimeout(() => {
    saving.value = false
  }, 1500)
}
</script>

<template>
  <div class="flex flex-col items-start gap-4">
    <MSwitch v-model="visible" label="Visible" />
    <div class="flex h-24 items-center gap-4">
      <MFab icon="add" aria-label="Add" :visible="visible" />
      <MFab icon="save" label="Save" :loading="saving" @click="save" />
    </div>
  </div>
</template>
