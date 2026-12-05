<script setup lang="ts">
import { items } from '../sidebar/app'
import Page from './Page.vue'

const page = ref('overview')
</script>

<template>
  <div class="h-[40rem] w-full overflow-hidden rounded-md border border-outline-variant">
    <MAppLayout variant="plain" header-width="full" breakpoint="md" class="h-full">
      <template #navigation>
        <MSidebar v-model="page" :items="items" />
      </template>
      <template #header>
        <MAppBar>
          <span class="flex items-center gap-2">
            <MIcon name="deployed_code" fill class="text-primary" />
            <span class="font-medium">Acme</span>
          </span>
          <template #actions>
            <MButton variant="text" icon="settings" aria-label="Settings" />
            <MAvatar name="Ada Lovelace" size="sm" class="ms-1" />
          </template>
        </MAppBar>
      </template>
      <Page title="Overview" />
    </MAppLayout>
  </div>
</template>
