<script setup lang="ts">
const { isDark, toggle } = useColorScheme()
</script>

<template>
  <MButton
    :icon="isDark ? 'light_mode' : 'dark_mode'"
    :aria-label="isDark ? 'Light' : 'Dark'"
    @click="toggle()"
  />
</template>
