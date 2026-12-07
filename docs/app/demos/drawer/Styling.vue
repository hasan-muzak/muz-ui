<template>
  <MDrawer
    title="Filters"
    description="Narrow the list down."
    side="bottom"
    :ui="{
      root: 'bg-surface-container',
      handle: 'before:bg-primary',
      header: 'pb-1',
      title: 'text-lg',
      body: 'pb-8',
      closeIcon: 'text-primary',
    }"
    closable
  >
    <template #trigger>
      <MButton variant="outlined">
        Styled drawer
      </MButton>
    </template>
    <p>The grip, the title and the close icon are styled through <code>ui</code>.</p>
  </MDrawer>
</template>
