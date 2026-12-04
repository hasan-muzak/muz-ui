<template>
  <!-- The ripple uses the host's text colour. -->
  <div class="relative grid h-24 w-40 cursor-pointer place-items-center overflow-hidden rounded-lg bg-primary text-xs text-on-primary">
    <MRipple mode="wave" />
    on primary
  </div>
  <div class="relative grid h-24 w-40 cursor-pointer place-items-center overflow-hidden rounded-lg bg-error-container text-xs text-on-error-container">
    <MRipple mode="wave" />
    on error container
  </div>
  <div class="relative grid h-24 w-40 cursor-pointer place-items-center overflow-hidden rounded-lg bg-surface-container-high text-xs text-tertiary">
    <MRipple mode="sweep" />
    tertiary sweep
  </div>
</template>
