<template>
  <!-- The axes are inherited custom properties: set them on any ancestor. The change animates. -->
  <button class="group flex items-center gap-2 rounded-md px-3 py-2 text-sm outline-primary hover:[--mz-icon-fill:1] hover:[--mz-icon-weight:600] focus-visible:outline-2">
    <MIcon name="favorite" :size="24" class="text-error" />
    <MIcon name="star" :size="24" class="text-warning" />
    <MIcon name="bookmark" :size="24" class="text-primary" />
    Hover me
  </button>
</template>
