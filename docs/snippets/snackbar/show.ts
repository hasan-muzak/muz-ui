const snackbar = useSnackbar()

snackbar.show('Saved')
snackbar.error('Could not save', {
  action: { label: 'Retry', onClick: save },
})
