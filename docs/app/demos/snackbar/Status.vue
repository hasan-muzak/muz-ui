<script setup>
const snackbar = useSnackbar()
</script>

<template>
  <MButton variant="tonal" color="success" @click="snackbar.success('Changes saved')">
    Success
  </MButton>
  <MButton variant="tonal" color="error" @click="snackbar.error('Could not save', { description: 'Check your connection and try again.' })">
    Error
  </MButton>
  <MButton variant="tonal" color="warning" @click="snackbar.warning('Your trial ends tomorrow')">
    Warning
  </MButton>
  <MButton variant="tonal" color="info" @click="snackbar.info('A new version is available')">
    Info
  </MButton>
</template>
