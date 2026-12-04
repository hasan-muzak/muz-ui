<template>
  <div class="grid w-full max-w-md gap-6">
    <MFileUpload size="sm" aria-label="File" :model-value="{ name: 'Notes.md', size: 2150 }" />
    <MFileUpload size="md" aria-label="File" :model-value="{ name: 'Notes.md', size: 2150 }" />
    <MFileUpload size="lg" aria-label="File" :model-value="{ name: 'Notes.md', size: 2150 }" />
  </div>
</template>
