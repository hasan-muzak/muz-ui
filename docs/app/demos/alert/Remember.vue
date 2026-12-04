<script setup lang="ts">
// Remembered per browser. `initOnMounted` keeps server and client markup equal.
const open = useLocalStorage('docs-alert-changelog', true, { initOnMounted: true })
</script>

<template>
  <MAlert v-model:open="open" closable icon="new_releases" color="tertiary" title="Version 2 is out" description="Close this and reload the page: it stays closed." />
  <MButton v-if="!open" variant="text" icon="restart_alt" @click="open = true">
    Forget my choice
  </MButton>
</template>
