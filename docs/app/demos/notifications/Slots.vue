<script setup lang="ts">
import { notes } from './notes'

const items = notes()
const only = ref<string[]>([])
const categories = [
  ...new Set(items.map(item => item.category!)),
]
const shown = computed(() => only.value.length
  ? items.filter(item => only.value.includes(item.category!))
  : items)
</script>

<template>
  <MNotifications :items="shown" inline :tabs="false" :ui="{ root: 'max-h-104' }" end-text="">
    <template #actions>
      <MMenu v-model="only" multiple :items="categories.map(title => ({ title, value: title }))" align="end">
        <template #trigger>
          <MButton variant="text" icon="filter_list" aria-label="Filter" />
        </template>
      </MMenu>
      <MButton variant="text" icon="settings" aria-label="Notification settings" />
    </template>
    <template #footer>
      <MButton variant="text" size="sm" trailing-icon="arrow_forward">
        All notifications
      </MButton>
    </template>
  </MNotifications>
</template>
