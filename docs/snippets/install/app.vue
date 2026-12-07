<script setup lang="ts">
const name = ref('')
const snackbar = useSnackbar()
</script>

<template>
  <MTextField v-model="name" label="Project name" />
  <MButton icon="add" variant="tonal" @click="snackbar.show(`Created ${name}`)">
    Create
  </MButton>
  <MSnackbarHost />
</template>
