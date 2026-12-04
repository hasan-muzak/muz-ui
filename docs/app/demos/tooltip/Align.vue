<script setup lang="ts">
const aligns = ['start', 'center', 'end'] as const
</script>

<template>
  <MTooltip v-for="align in aligns" :key="align" :align="align" side="bottom" text="Tip">
    <MButton variant="outlined" class="w-28">
      {{ align }}
    </MButton>
  </MTooltip>
</template>
