<script setup lang="ts">
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex w-full flex-col gap-8">
    <MPageHeader v-for="size in sizes" :key="size" :size="size" :level="2" icon="group" :title="`Members (${size})`" description="Who can see and change this project." divided>
      <template #actions>
        <MButton :size="size === 'sm' ? 'sm' : 'md'" icon="person_add">
          Invite
        </MButton>
      </template>
    </MPageHeader>
  </div>
</template>
