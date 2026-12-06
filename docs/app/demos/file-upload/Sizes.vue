<template>
  <div class="grid w-full max-w-md gap-6">
    <MFileUpload v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" aria-label="File" :model-value="{ name: 'Notes.md', size: 2150 }" />
  </div>
</template>
