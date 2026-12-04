<script setup>
import { ref } from 'vue'

const snackbar = useSnackbar()
const deleted = ref(false)

function remove() {
  deleted.value = true
  snackbar.show('Project deleted', {
    action: {
      label: 'Undo',
      onClick: () => { deleted.value = false },
    },
  })
}
</script>

<template>
  <MButton :disabled="deleted" color="error" variant="tonal" icon="delete" @click="remove">
    {{ deleted ? 'Deleted' : 'Delete project' }}
  </MButton>
</template>
