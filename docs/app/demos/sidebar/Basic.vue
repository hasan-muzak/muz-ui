<script setup lang="ts">
import { sections } from './app'
import Frame from './Frame.vue'

const page = ref('overview')
</script>

<template>
  <Frame inset>
    <MSidebar v-model="page" :sections="sections" />
    <template #page>
      <p class="text-sm text-on-surface-variant">
        Page: <code>{{ page }}</code>
      </p>
    </template>
  </Frame>
</template>
