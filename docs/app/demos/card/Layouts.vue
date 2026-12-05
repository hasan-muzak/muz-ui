<script setup lang="ts">
const layouts = ['plain', 'layered', 'outside'] as const
</script>

<template>
  <MCardGroup class="w-full" :min-width="220">
    <MCard v-for="layout in layouts" :key="layout" :layout="layout" :title="layout">
      Signs your records, so nobody can answer in your name.
      <template #actions>
        <MSwitch aria-label="On" />
      </template>
      <template #footer>
        Changed yesterday
      </template>
    </MCard>
  </MCardGroup>
</template>
