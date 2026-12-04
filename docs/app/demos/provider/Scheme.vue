<template>
  <MProvider scheme="light">
    <div class="flex flex-col items-start gap-3 rounded-lg bg-surface p-4 text-on-surface">
      <span class="text-xs text-on-surface-variant">scheme="light"</span>
      <MButton icon="light_mode">Always light</MButton>
    </div>
  </MProvider>
  <MProvider scheme="dark">
    <div class="flex flex-col items-start gap-3 rounded-lg bg-surface p-4 text-on-surface">
      <span class="text-xs text-on-surface-variant">scheme="dark"</span>
      <MButton icon="dark_mode">Always dark</MButton>
    </div>
  </MProvider>
</template>
