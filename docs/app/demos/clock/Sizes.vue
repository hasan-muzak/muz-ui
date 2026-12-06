<template>
  <div class="flex flex-wrap items-start justify-center gap-6">
    <MClock v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" bordered model-value="15:30" />
    <MClock size="sm" variant="dial" color="tertiary" bordered model-value="15:30" />
    <MClock disabled bordered model-value="15:30" />
    <MClock disabled variant="dial" size="sm" bordered model-value="15:30" />
  </div>
</template>
