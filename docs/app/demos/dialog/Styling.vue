<template>
  <MDialog
    title="Delete the project?"
    description="Its files and its history go too."
    icon="delete"
    color="error"
    :ui="{
      overlay: 'bg-error/10',
      header: 'border-b-outline-variant',
      title: 'text-lg',
      description: 'italic',
      actions: 'justify-between',
      close: 'bg-surface-container',
      closeIcon: 'text-error',
    }"
    closable
  >
    <template #trigger>
      <MButton variant="outlined">
        Styled dialog
      </MButton>
    </template>
    <template #actions="{ close }">
      <MButton variant="text" @click="close">
        Cancel
      </MButton>
      <MButton color="error" @click="close">
        Delete
      </MButton>
    </template>
  </MDialog>
</template>
