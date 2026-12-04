<template>
  <MProvider theme="material">
    <div class="flex flex-col items-start gap-3 rounded-lg border border-outline-variant bg-surface p-4 text-on-surface">
      <span class="text-xs text-on-surface-variant">theme="material"</span>
      <MButton icon="add">Create</MButton>
    </div>
  </MProvider>
  <MProvider theme="normal">
    <div class="flex flex-col items-start gap-3 rounded-lg border border-outline-variant bg-surface p-4 text-on-surface">
      <span class="text-xs text-on-surface-variant">theme="normal"</span>
      <MButton icon="add">Create</MButton>
    </div>
  </MProvider>
</template>
