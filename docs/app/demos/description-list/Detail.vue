<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
const items = [
  { label: 'Zone', value: 'acme.dev' },
  {
    key: 'zone',
    label: 'Zone ID',
    value: '4c2d1f0e9b8a7c6d5e4f3a2b1c0d9e8f',
    mono: true,
    copy: true,
  },
  { label: 'Plan', value: 'Pro' },
  { label: 'Name servers', value: 'ada.ns.example.com, grace.ns.example.com' },
  { label: 'Activated', value: '14 March 2026' },
  { label: 'Notes', value: '' },
]
</script>

<template>
  <div class="flex w-full flex-col gap-4">
    <MSwitch v-model="loading" label="Loading" />
    <MPageHeader title="acme.dev" description="Proxied through the edge since March." icon="language" :level="2">
      <template #meta>
        <MBadge label="Active" color="success" />
      </template>
      <template #actions>
        <MButton variant="outlined" icon="settings">
          Settings
        </MButton>
      </template>
    </MPageHeader>
    <MCard title="Overview">
      <MDescriptionList :items="items" :columns="2" :label-width="120" :loading="loading" />
    </MCard>
  </div>
</template>
