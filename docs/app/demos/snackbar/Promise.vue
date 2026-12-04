<script setup>
const snackbar = useSnackbar()

function deploy(works) {
  const deployment = new Promise((resolve, reject) => {
    setTimeout(works ? resolve : reject, 2000, works
      ? { version: 42 }
      : new Error('The build failed'))
  })
  snackbar.promise(deployment, {
    loading: 'Deploying …',
    success: ({ version }) => `Version ${version} is live`,
    error: error => ({ title: 'Not deployed', description: error.message }),
  }).catch(() => {})
}
</script>

<template>
  <MButton @click="deploy(true)">
    Deploy
  </MButton>
  <MButton variant="outlined" @click="deploy(false)">
    Deploy with an error
  </MButton>
</template>
