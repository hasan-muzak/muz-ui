<template>
  <div class="grid gap-4">
    <div v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" class="flex flex-wrap gap-3">
      <MFileIcon v-for="name in ['a.pdf', 'a.docx', 'a.csv', 'a.pptx', 'a.png', 'a.mp4', 'a.zip', 'a.ts', 'a.abc', 'README']" :key="name" :name="name" :size="size" />
    </div>
  </div>
</template>
