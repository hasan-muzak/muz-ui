<script setup lang="ts">
const long = JSON.stringify(Array.from({ length: 40 }, (_, index) => ({ id: index + 1, active: index % 3 === 0 })), null, 2)
</script>

<template>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <MJsonEditor label="Grows to 240px, then scrolls" :model-value="long" :min-height="80" :max-height="240" />
    <MJsonEditor label="Always 240px, lines wrap" :model-value="long" :height="240" wrap :line-numbers="false" :folding="false" />
  </div>
</template>
