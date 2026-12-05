<script setup lang="ts">
import { items } from './app'
import Frame from './Frame.vue'
</script>

<template>
  <Frame>
    <MSidebar :items="items" variant="filled" model-value="observability" class="border-e border-outline-variant">
      <template #header="{ collapsed }">
        <MAvatar name="Acme" size="sm" class="shrink-0" />
        <span v-if="!collapsed" class="ms-2 truncate text-sm font-medium">Acme account</span>
      </template>
      <template #footer="{ collapsed }">
        <MButton v-if="!collapsed" variant="outlined" icon="search" block>
          Search
        </MButton>
        <MButton v-else variant="text" icon="search" aria-label="Search" />
      </template>
    </MSidebar>
  </Frame>
</template>
