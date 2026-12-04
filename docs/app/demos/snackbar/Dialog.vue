<script setup>
const snackbar = useSnackbar()
</script>

<template>
  <MDialog title="Share" description="The message is above the dialog, which stays open.">
    <template #trigger>
      <MButton>Share</MButton>
    </template>
    <template #actions>
      <MButton variant="filled" @click="snackbar.show('Link copied', { action: { label: 'Open' } })">
        Copy link
      </MButton>
    </template>
  </MDialog>
</template>
