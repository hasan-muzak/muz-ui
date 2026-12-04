<template>
  <MDrawer
    side="bottom"
    title="The whole width"
    class="max-w-none"
    :ui="{ title: 'text-primary', handle: 'before:bg-primary' }"
  >
    <template #trigger>
      <MButton variant="outlined">
        Open
      </MButton>
    </template>
  </MDrawer>
</template>
