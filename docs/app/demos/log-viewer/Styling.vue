<script setup lang="ts">
import { makeLogs } from './logs'

const entries = makeLogs(40)
</script>

<template>
  <MCard flush class="w-full">
    <!-- `search*` reaches the search field, `fullscreenButton*` and `configButton*` the buttons of the header. -->
    <MLogViewer
      :entries="entries"
      title="Query results"
      searchable
      :height="320"
      :ui="{
        title: 'text-primary',
        message: 'font-sans',
        jsonKey: 'text-tertiary',
        searchContainer: 'rounded-pill',
        configButtonLabel: 'font-semibold',
      }"
    />
  </MCard>
</template>
