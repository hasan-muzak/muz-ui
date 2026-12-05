<template>
  <div class="flex flex-wrap items-center justify-center gap-6">
    <MKbd v-for="size in ['sm', 'md', 'lg']" :key="size" :size="size" keys="mod+shift+k" />
  </div>
</template>
