<script setup lang="ts">
const sizes = ['auto', 'xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <MPopover v-for="size in sizes" :key="size" :size="size" :title="size" description="Short text.">
    <template #trigger>
      <MButton variant="outlined">
        {{ size }}
      </MButton>
    </template>
  </MPopover>
  <MPopover size="trigger" title="trigger" description="As wide as its button.">
    <template #trigger>
      <MButton variant="outlined" class="w-64">
        trigger
      </MButton>
    </template>
  </MPopover>
</template>
