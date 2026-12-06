<template>
  <!-- `absolute` keeps them in this box; without it they float over the window. -->
  <div class="relative h-64 w-full overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
    <MFab icon="menu" size="sm" variant="surface" aria-label="Menu" position="top-start" absolute />
    <MFab icon="search" size="sm" variant="surface" aria-label="Search" position="top-end" absolute />
    <MFab icon="my_location" variant="surface" aria-label="Where am I" position="bottom-start" absolute />
    <MFab icon="directions" label="Directions" position="bottom-end" absolute />
  </div>
</template>
