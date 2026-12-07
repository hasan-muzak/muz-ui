<script setup lang="ts">
import { notes } from './notes'

const items = notes()
</script>

<template>
  <MNotifications :items="items" inline :ui="{ root: 'max-h-112' }" />
</template>
