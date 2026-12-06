<template>
  <div class="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
    <MShader
      v-for="preset in ['mesh', 'aurora', 'grain', 'dots', 'lines', 'plasma', 'halftone']"
      :key="preset"
      :preset="preset"
      color="info"
      pointer
      class="h-44 rounded-xl border border-outline-variant"
    >
      <span class="m-3 inline-block rounded-sm bg-surface px-2 py-1 font-mono text-[0.6875rem]">{{ preset }}</span>
    </MShader>
  </div>
</template>
