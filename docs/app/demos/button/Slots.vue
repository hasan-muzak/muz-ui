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
      <MKbd keys="mod+k" size="sm" />
    </template>
  </MButton>
</template>
