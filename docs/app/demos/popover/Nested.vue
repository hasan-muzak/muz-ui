<template>
  <MDialog title="Edit task">
    <template #trigger>
      <MButton variant="outlined">
        Open dialog
      </MButton>
    </template>
    <MPopover title="Labels" arrow>
      <template #trigger>
        <MButton variant="tonal">
          Open popover
        </MButton>
      </template>
      <MDialog title="New label" size="sm">
        <template #trigger>
          <MButton variant="tonal">
            New label
          </MButton>
        </template>
        Closing this brings you back to the popover.
      </MDialog>
    </MPopover>
  </MDialog>
</template>
