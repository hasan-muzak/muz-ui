<script setup lang="ts">
import { items } from '../sidebar/app'
import Page from './Page.vue'

const page = ref('overview')
</script>

<template>
  <!-- As wide as a phone: the navigation is in a drawer, opened from the bar. -->
  <div class="mx-auto h-[40rem] w-full max-w-sm overflow-hidden rounded-xl border border-outline-variant">
    <MAppLayout title="Overview" class="h-full">
      <template #navigation>
        <MSidebar v-model="page" :items="items" />
      </template>
      <Page title="Overview" />
    </MAppLayout>
  </div>
</template>
