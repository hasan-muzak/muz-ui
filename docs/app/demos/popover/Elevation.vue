<template>
  <MPopover :elevation="0" bordered arrow title="A line instead of a shadow">
    <template #trigger>
      <MButton variant="outlined">
        Border
      </MButton>
    </template>
  </MPopover>
  <MPopover :elevation="5" :bordered="false" arrow title="The deepest shadow">
    <template #trigger>
      <MButton variant="outlined">
        Elevation 5
      </MButton>
    </template>
  </MPopover>
</template>
