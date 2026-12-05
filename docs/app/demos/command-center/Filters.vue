<script setup lang="ts">
import { actions, pages, people, settings } from './commands'

const scope = ref<string | number | null>(null)
const search = ref('in')
</script>

<template>
  <MCommandCenter v-model:scope="scope" v-model:search="search" :groups="[pages, people, settings, actions]" filters="chips" inline height="20rem" />
</template>
