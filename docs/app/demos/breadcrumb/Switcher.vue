<script setup lang="ts">
import { ref } from 'vue'

const project = ref('muz-ui')
</script>

<template>
  <MBreadcrumb separator="slash" :items="[{ label: 'Ada’s team', href: '#' }, { label: project }]">
    <template #after="{ current }">
      <MMenu v-if="current" v-model="project" :items="['muz-ui', 'muz-docs', 'muz-api'].map(name => ({ title: name, value: name }))">
        <template #trigger>
          <MButton size="sm" variant="text" color="secondary" icon="unfold_more" aria-label="Change project" />
        </template>
      </MMenu>
    </template>
  </MBreadcrumb>
</template>
