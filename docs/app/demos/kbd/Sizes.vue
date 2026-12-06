<template>
  <div class="flex flex-wrap items-center justify-center gap-6">
    <MKbd v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" keys="mod+shift+k" />
  </div>
</template>
