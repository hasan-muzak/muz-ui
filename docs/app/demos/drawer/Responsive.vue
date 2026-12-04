<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core'

const wide = useMediaQuery('(min-width: 640px)')
</script>

<template>
  <MDrawer :side="wide ? 'right' : 'bottom'" title="Details">
    <template #trigger>
      <MButton variant="outlined">
        Open
      </MButton>
    </template>
    Beside the page on a wide screen, under your thumb on a phone.
  </MDrawer>
</template>
