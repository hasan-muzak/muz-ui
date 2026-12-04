<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-wrap justify-center gap-3">
      <MButton color="primary">Primary</MButton>
      <MButton color="secondary">Secondary</MButton>
      <MButton color="tertiary">Tertiary</MButton>
      <MButton color="success">Success</MButton>
      <MButton color="warning">Warning</MButton>
      <MButton color="error">Error</MButton>
      <MButton color="info">Info</MButton>
    </div>
    <div class="flex flex-wrap justify-center gap-3">
      <MButton variant="tonal" color="success" icon="check">Approve</MButton>
      <MButton variant="outlined" color="error" icon="delete">Delete</MButton>
      <MButton variant="text" color="info" icon="info">Details</MButton>
    </div>
  </div>
</template>
