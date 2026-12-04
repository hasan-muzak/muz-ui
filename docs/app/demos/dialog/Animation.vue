<template>
  <MDialog title="Animated" description="I fade and settle.">
    <template #trigger>
      <MButton variant="outlined">
        Animated
      </MButton>
    </template>
  </MDialog>
  <MDialog disable-animation title="Not animated" description="I am there at once.">
    <template #trigger>
      <MButton variant="outlined">
        Not animated
      </MButton>
    </template>
  </MDialog>
</template>
