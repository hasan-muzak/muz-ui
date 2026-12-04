<template>
  <MDrawer :elevation="0" inset title="No shadow">
    <template #trigger>
      <MButton variant="outlined">
        Flat
      </MButton>
    </template>
  </MDrawer>
  <MDrawer :elevation="0" bordered inset title="A line instead">
    <template #trigger>
      <MButton variant="outlined">
        Border
      </MButton>
    </template>
  </MDrawer>
  <MDrawer :elevation="0" :bordered="false" class="ring-4 ring-primary/30" inset title="A ring instead">
    <template #trigger>
      <MButton variant="outlined">
        Ring
      </MButton>
    </template>
  </MDrawer>
  <MDrawer :elevation="5" inset title="The deepest shadow">
    <template #trigger>
      <MButton variant="outlined">
        Elevation 5
      </MButton>
    </template>
  </MDrawer>
</template>
