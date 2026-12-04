<template>
  <MPopover size="sm" :ui="{ body: 'p-0' }" class="overflow-hidden">
    <template #trigger>
      <MButton variant="outlined">
        No padding
      </MButton>
    </template>
    <div class="h-16 bg-primary-container" />
    <p class="p-4">
      Content up to the edge.
    </p>
  </MPopover>
</template>
