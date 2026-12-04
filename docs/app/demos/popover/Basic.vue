<template>
  <MPopover title="Share this page" description="Anyone with the link can read it.">
    <template #trigger>
      <MButton icon="share">
        Share
      </MButton>
    </template>
    <template #actions="{ close }">
      <MButton @click="close">
        Copy link
      </MButton>
    </template>
  </MPopover>
</template>
