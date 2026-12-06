<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <MSnackbar v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" color="info" :title="size" :action="{ label: 'Action' }" closable />
  </div>
</template>
