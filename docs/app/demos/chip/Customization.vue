<template>
  <MChip class="border-dashed" icon="add" label="Add a filter" />
  <MChip :model-value="true" checked-icon="favorite" color="error" label="Favourite" />
  <MChip label="Status">
    <template #leading>
      <span class="size-2 rounded-full bg-success" />
    </template>
  </MChip>
</template>
