<script setup lang="ts">
import { account, sections } from './app'
import Frame from './Frame.vue'

const page = ref('overview')
</script>

<template>
  <Frame inset>
    <MSidebar
      v-model="page"
      :sections="sections"
      :account="account"
      :ui="{
        rail: 'border-e border-outline-variant',
        railIndicator: '[--mz-icon-size:1.25rem]',
        railLabel: 'text-xs',
        title: 'text-on-surface',
        listItemTitle: 'font-medium',
        listItemIcon: 'text-primary',
        listGroupLabel: 'uppercase tracking-wide',
        railAccountAvatar: 'ring-2 ring-primary',
      }"
    />
  </Frame>
</template>
