<script setup lang="ts">
import { notes } from './notes'

const items = notes()
</script>

<template>
  <MNotifications :items="items" inline height="28rem" />
</template>
