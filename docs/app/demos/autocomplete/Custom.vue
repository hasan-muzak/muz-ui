<script setup lang="ts">
const packages = [
  { value: 'vue', label: 'vue', downloads: '7M' },
  { value: 'vue-router', label: 'vue-router', downloads: '4M' },
  { value: 'nuxt', label: 'nuxt', downloads: '1M' },
  { value: 'pinia', label: 'pinia', downloads: '3M' },
]
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MAutocomplete label="Package" :options="packages" model-value="vue">
      <template #option="{ option, search }">
        <span class="flex min-w-0 grow flex-col">
          <MHighlight class="truncate font-mono" :text="option.label!" :query="search" />
          <span class="text-on-surface-variant">{{ option.downloads }} a week</span>
        </span>
      </template>
      <template #empty="{ search }">
        No package is called “{{ search }}”.
      </template>
    </MAutocomplete>
  </div>
</template>
