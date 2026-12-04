<template>
  <MDialog title="Invite people" description="They get an email with a link to this workspace.">
    <template #trigger>
      <MButton>Invite</MButton>
    </template>
    <template #actions="{ close }">
      <MButton @click="close">
        Cancel
      </MButton>
      <MButton variant="filled" @click="close">
        Send invite
      </MButton>
    </template>
  </MDialog>
</template>
