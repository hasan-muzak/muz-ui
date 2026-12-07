<script setup lang="ts">
import { groups } from './commands'
</script>

<template>
  <MCommandCenter :groups="groups" inline :ui="{ results: 'max-h-88' }" />
</template>
