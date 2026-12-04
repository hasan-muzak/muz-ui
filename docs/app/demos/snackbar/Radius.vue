<template>
  <div class="grid w-full max-w-2xl gap-3 sm:grid-cols-2">
    <MSnackbar v-for="radius in ['none', 'sm', 'lg', 'full']" :key="radius" :radius="radius" :title="radius" closable />
  </div>
</template>
