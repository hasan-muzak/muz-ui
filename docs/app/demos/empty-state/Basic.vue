<script setup lang="ts">
import { ref } from 'vue'

const search = ref('wireframe kit')
</script>

<template>
  <div class="flex w-full max-w-xl flex-col gap-3">
    <MTextField v-model="search" icon="search" placeholder="Search files" aria-label="Search files" clearable />
    <MEmptyState
      variant="outlined"
      icon="description"
      :orbit="['folder', 'grid_on', 'article', 'image', 'table_chart', 'play_circle', 'description']"
      title="No files found"
      :description="search ? `Your search “${search}” did not match any files. Try other words.` : 'There are no files here yet.'"
    >
      <template #actions>
        <MButton v-if="search" variant="outlined" @click="search = ''">
          Clear search
        </MButton>
        <MButton icon="add">
          New document
        </MButton>
      </template>
    </MEmptyState>
  </div>
</template>
