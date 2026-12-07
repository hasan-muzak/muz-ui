<template>
  <!-- `root` is the state layer, `wave` what spreads from the pointer. -->
  <div class="relative grid h-24 w-40 cursor-pointer place-items-center overflow-hidden rounded-lg border border-outline-variant text-xs text-tertiary">
    <MRipple mode="wave" :ui="{ root: 'before:bg-tertiary', wave: 'bg-[radial-gradient(closest-side,currentColor,transparent)]' }" />
    tertiary wave
  </div>
  <div class="relative grid h-24 w-40 cursor-pointer place-items-center overflow-hidden rounded-lg border border-outline-variant text-xs">
    <MRipple mode="sweep" :ui="{ root: 'before:bg-primary' }" />
    primary sweep
  </div>
</template>
