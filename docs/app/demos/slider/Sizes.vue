<template>
  <div class="grid w-full max-w-sm gap-6">
    <MSlider v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" :aria-label="size" :model-value="60" />
    <MSlider v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" variant="bar" :size="size" :aria-label="size" :model-value="60" />
  </div>
</template>
