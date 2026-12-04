<script setup>
const snackbar = useSnackbar()
</script>

<template>
  <MButton @click="snackbar.show('Link copied')">
    Copy link
  </MButton>
</template>
