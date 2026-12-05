<script setup lang="ts">
/** A small app window for the demos: the sidebar, and a page beside it. */
defineProps<{ inset?: boolean }>()
</script>

<template>
  <div class="flex h-[36rem] w-full overflow-hidden rounded-md border border-outline-variant" :class="inset ? 'bg-surface-container' : 'bg-surface'">
    <slot />
    <div class="flex min-w-0 grow flex-col gap-3 p-6" :class="inset && 'm-2 ms-0 rounded-lg bg-surface'">
      <slot name="page">
        <div class="h-6 w-40 rounded-xs bg-on-surface/8" />
        <div class="grid grow grid-cols-2 gap-3">
          <div class="rounded-sm bg-on-surface/4" />
          <div class="rounded-sm bg-on-surface/4" />
          <div class="col-span-2 rounded-sm bg-on-surface/4" />
        </div>
      </slot>
    </div>
  </div>
</template>
