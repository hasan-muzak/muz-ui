<script setup lang="ts">
const saving = ref(false)

function save(): void {
  saving.value = true
  setTimeout(() => {
    saving.value = false
  }, 1500)
}
</script>

<template>
  <MButton icon="save" :loading="saving" @click="save">
    {{ saving ? 'Saving' : 'Save changes' }}
  </MButton>
  <MButton variant="outlined" loading>
    Always loading
  </MButton>
</template>
