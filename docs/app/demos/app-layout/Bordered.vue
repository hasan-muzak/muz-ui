<script setup lang="ts">
import { notes } from '../notifications/notes'
import { account, items } from '../sidebar/app'
import Page from './Page.vue'

const page = ref('overview')
const alerts = notes()
</script>

<template>
  <div class="h-[40rem] w-full overflow-hidden rounded-md border border-outline-variant">
    <MAppLayout persist="docs-bordered" breakpoint="md" title="Acme" class="h-full">
      <template #navigation>
        <MSidebar v-model="page" :items="items" :account="account">
          <template #header="{ collapsed }">
            <span class="flex min-w-0 items-center gap-2 px-2">
              <MIcon name="deployed_code" fill class="text-primary" />
              <span v-if="!collapsed" class="truncate text-base font-medium">Acme</span>
            </span>
          </template>
        </MSidebar>
      </template>
      <template #header>
        <MAppBar title="Overview">
          <template #actions>
            <MButton variant="text" icon="help" aria-label="Help" />
            <MNotifications :items="alerts" />
            <MAvatar name="Ada Lovelace" size="sm" class="ms-1" />
          </template>
        </MAppBar>
      </template>
      <Page title="Overview" />
    </MAppLayout>
  </div>
</template>
