<script setup>
const snackbar = useSnackbar()
</script>

<template>
  <MButton @click="snackbar.warning('You are offline', { id: 'offline', duration: false, closable: true })">
    Go offline
  </MButton>
  <MButton variant="outlined" @click="snackbar.success('Back online', { id: 'offline' })">
    Go online
  </MButton>
</template>
