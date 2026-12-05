<script setup lang="ts">
import { account, sections } from './app'
import Frame from './Frame.vue'

const page = ref('overview')
</script>

<template>
  <Frame inset>
    <MSidebar v-model="page" :sections="sections" :account="account" />
    <template #page>
      <p class="text-sm text-on-surface-variant">
        Page: <code>{{ page }}</code>
      </p>
    </template>
  </Frame>
</template>
