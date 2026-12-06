<script setup lang="ts">
import { account, sections } from '../sidebar/app'
import Page from './Page.vue'

const page = ref('overview')
const range = ref('7d')
</script>

<template>
  <div class="h-[40rem] w-full overflow-hidden rounded-md border border-outline-variant">
    <MAppLayout variant="inset" persist="docs-inset" breakpoint="md" class="h-full">
      <template #navigation>
        <MSidebar v-model="page" :sections="sections" :account="account" :ui="{ rail: 'border-e border-outline-variant' }" />
      </template>
      <template #header>
        <MAppBar>
          <MBreadcrumb :items="[{ label: 'Analyze' }, { label: 'Overview' }]" />
          <template #actions>
            <MSelect
              v-model="range"
              :options="[{ value: '24h', label: 'Last 24 hours' }, { value: '7d', label: 'Last 7 days' }, { value: '30d', label: 'Last 30 days' }]"
              size="sm"
              aria-label="Range"
              class="w-36"
            />
          </template>
        </MAppBar>
      </template>
      <Page title="Overview" />
      <template #footer>
        <div class="flex items-center justify-end gap-3 px-3 pb-2 text-xs text-on-surface-variant">
          <span class="flex items-center gap-1.5"><MProgressCircle :value="3" :max="6" size="xs" aria-label="Setup" /> 3 / 6 setup</span>
          <span>Updated just now</span>
        </div>
      </template>
    </MAppLayout>
  </div>
</template>
