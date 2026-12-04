<script setup>
const colors = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
]
</script>

<template>
  <div class="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
    <template v-for="color in colors" :key="color">
      <MSnackbar :color="color" :title="color" icon="bolt" :action="{ label: 'Action' }" />
      <MSnackbar :color="color" variant="tonal" :title="color" icon="bolt" :action="{ label: 'Action' }" />
    </template>
  </div>
</template>
