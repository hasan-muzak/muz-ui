<script setup lang="ts">
import type { TagData } from '@badelellc/ui'
import { ref } from 'vue'

const tags = ref<TagData[]>([
  { label: 'Design' },
  { label: 'Research' },
  { label: 'Mobile' },
])

async function remove(index: number): Promise<void> {
  const tag = tags.value[index]!
  tag.loading = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  tags.value = tags.value.filter(item => item !== tag)
}
</script>

<template>
  <MTagGroup :tags="tags" removable aria-label="Labels" @remove="(_, index) => remove(index)" />
</template>
