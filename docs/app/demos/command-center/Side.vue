<script setup lang="ts">
import { actions, pages, people, settings } from './commands'
</script>

<template>
  <MCommandCenter :groups="[pages, people, settings, actions]" filters="side" size="xl" inline :ui="{ results: 'max-h-88' }" />
</template>
