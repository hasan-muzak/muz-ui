<script setup>
const snackbar = useSnackbar()

function exportData() {
  let percent = 0
  const message = snackbar.show('Exporting: 0%', { loading: true, closable: true })
  const timer = setInterval(() => {
    percent += 20
    if (percent < 100)
      return message.update({ title: `Exporting: ${percent}%` })
    clearInterval(timer)
    message.update({
      title: 'Export ready',
      loading: false,
      color: 'success',
      action: { label: 'Download' },
    })
  }, 500)
  message.closed.then(() => clearInterval(timer))
}
</script>

<template>
  <MButton @click="exportData">
    Export
  </MButton>
</template>
