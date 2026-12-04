<template>
  <MDialog :elevation="0" title="No shadow">
    <template #trigger>
      <MButton variant="outlined">
        Flat
      </MButton>
    </template>
  </MDialog>
  <MDialog :elevation="0" bordered title="A line instead">
    <template #trigger>
      <MButton variant="outlined">
        Border
      </MButton>
    </template>
  </MDialog>
  <MDialog :elevation="0" :bordered="false" class="ring-4 ring-primary/30" title="A ring instead">
    <template #trigger>
      <MButton variant="outlined">
        Ring
      </MButton>
    </template>
  </MDialog>
  <MDialog :elevation="5" title="The deepest shadow">
    <template #trigger>
      <MButton variant="outlined">
        Elevation 5
      </MButton>
    </template>
  </MDialog>
</template>
