<template>
  <div class="flex flex-wrap items-center gap-4">
    <MFab icon="edit" label="Compose" :ui="{ root: 'rounded-full', icon: 'text-tertiary', labelText: 'uppercase tracking-wide' }" />
    <MFab icon="add" aria-label="Add" variant="surface" :ui="{ ripple: 'before:bg-tertiary', icon: 'rotate-45' }" />
  </div>
</template>
