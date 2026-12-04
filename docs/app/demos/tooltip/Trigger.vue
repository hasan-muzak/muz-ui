<template>
  <MDialog title="Shortcuts">
    <template #trigger>
      <MTooltip text="Keyboard shortcuts">
        <MButton icon="keyboard" variant="tonal" aria-label="Shortcuts" />
      </MTooltip>
    </template>
    <MTooltip text="Copied to your clipboard">
      <MButton variant="outlined">
        A tooltip in a dialog
      </MButton>
    </MTooltip>
  </MDialog>
</template>
