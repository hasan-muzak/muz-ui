<script setup lang="ts">
import { items } from '../sidebar/app'
import Page from './Page.vue'

const page = ref('overview')
</script>

<template>
  <!-- As wide as a phone: the bar has its menu button, the navigation is in the drawer. -->
  <div class="mx-auto h-[40rem] w-full max-w-sm overflow-hidden rounded-xl border border-outline-variant">
    <MAppLayout
      title="Overview"
      class="h-full"
      :ui="{
        main: 'bg-surface-container-low',
        appBar: 'border-b border-outline-variant',
        appBarTitle: 'font-semibold',
        appBarMenuIcon: 'text-primary',
        drawerContent: 'border-e border-outline-variant',
      }"
    >
      <template #navigation>
        <MSidebar v-model="page" :items="items" />
      </template>
      <Page title="Overview" />
    </MAppLayout>
  </div>
</template>
