<template>
  <MMenu context class="w-48">
    <template #trigger>
      <div class="grid h-32 w-80 place-items-center rounded-md border border-dashed border-outline text-xs text-on-surface-variant select-none">
        Right-click here
      </div>
    </template>
    <MListItem title="Back" icon="arrow_back" />
    <MListItem title="Reload" icon="refresh" />
    <MListItem title="More tools" icon="build">
      <template #items>
        <MListItem title="Inspect" />
        <MListItem title="Console" />
      </template>
    </MListItem>
  </MMenu>
</template>
