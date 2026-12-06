<script setup lang="ts">
/** Stands in for a portrait: the person's initials over a print screen. The demos have no photographs of people. */
const props = defineProps<{ name: string }>()
const initials = computed(() => props.name.split(' ').map(part => part[0]).slice(0, 2).join(''))
</script>

<template>
  <div class="relative flex size-full min-h-56 items-end overflow-hidden bg-surface-container-high">
    <span aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(circle,var(--mz-color-on-surface)_1px,transparent_1.5px)] bg-size-[0.5rem_0.5rem] opacity-25 [mask-image:radial-gradient(circle_at_50%_40%,black,transparent_75%)]" />
    <span aria-hidden="true" class="relative m-auto font-(family-name:--mz-font-display) text-7xl text-on-surface/80">{{ initials }}</span>
  </div>
</template>
