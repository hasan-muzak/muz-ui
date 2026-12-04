<template>
  <div class="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
    <template v-for="variant in ['inverse', 'elevated', 'tonal', 'filled']" :key="variant">
      <MSnackbar :variant="variant" :title="variant" :action="{ label: 'Undo' }" closable />
      <MSnackbar :variant="variant" color="success" title="Saved" description="Everyone can see it now." :action="{ label: 'Open' }" closable />
    </template>
  </div>
</template>
