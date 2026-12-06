<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <MCardGroup class="w-full" :min-width="200">
    <MCard v-for="size in sizes" :key="size" :size="size" :title="size" description="Smaller text below" icon="inventory_2">
      What the card is about.
      <template #actions>
        <MButton icon="more_horiz" variant="text" color="secondary" aria-label="More" />
      </template>
    </MCard>
  </MCardGroup>
</template>
