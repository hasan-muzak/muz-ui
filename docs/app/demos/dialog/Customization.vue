<template>
  <MDialog
    title="Customised"
    description="Wider than any size, with a dark page behind it in both schemes."
    class="max-w-3xl"
    :ui="{ overlay: 'bg-scrim/50 backdrop-blur-none', title: 'text-primary' }"
  >
    <template #trigger>
      <MButton variant="outlined">
        Open
      </MButton>
    </template>
  </MDialog>
</template>
