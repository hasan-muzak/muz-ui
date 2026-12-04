<script setup>
const items = [
  { label: 'One', content: 'First' },
  { label: 'Two', content: 'Second' },
  { label: 'Three', content: 'Third' },
]
</script>

<template>
  <MTabs disable-animation :items="items" class="w-full max-w-md" aria-label="Without animation" />
</template>
