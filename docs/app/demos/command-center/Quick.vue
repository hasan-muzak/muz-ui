<script setup lang="ts">
import { actions, pages, quick, recent } from './commands'
</script>

<template>
  <MCommandCenter :groups="[quick, recent, pages, actions]" columns inline height="26rem" />
</template>
