<script setup>
const snackbar = useSnackbar()
const files = [
  'report.pdf',
  'budget.xlsx',
  'logo.svg',
  'notes.md',
  'photo.jpg',
  'plan.docx',
]

function upload() {
  for (const file of files)
    snackbar.show(`${file} uploaded`, { closable: true })
}
</script>

<template>
  <MButton @click="upload">
    Upload 6 files
  </MButton>
  <MButton variant="outlined" @click="snackbar.clear()">
    Clear all
  </MButton>
</template>
