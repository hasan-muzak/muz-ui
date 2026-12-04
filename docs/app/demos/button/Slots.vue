<template>
  <MButton variant="outlined">
    <template #leading>
      <span class="size-2 rounded-full bg-success" />
    </template>
    Online
  </MButton>

  <MButton variant="tonal">
    Search
    <template #trailing>
      <kbd class="rounded-xs bg-on-surface/10 px-1 font-mono text-[0.625rem]">⌘K</kbd>
    </template>
  </MButton>
</template>
