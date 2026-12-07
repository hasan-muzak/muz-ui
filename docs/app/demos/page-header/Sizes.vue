<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex w-full flex-col gap-8">
    <MPageHeader v-for="size in sizes" :key="size" :size="size" :level="2" icon="group" :title="`Members (${size})`" description="Who can see and change this project." :ui="{ root: 'border-b border-outline-variant pb-4' }">
      <template #actions>
        <MButton :size="size === 'xs' || size === 'sm' ? size : size === 'xl' ? 'lg' : 'md'" icon="person_add">
          Invite
        </MButton>
      </template>
    </MPageHeader>
  </div>
</template>
