<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
const people = [
  {
    value: 1,
    label: 'Ada Kaya',
    description: 'ada@example.com',
    avatar: face('#6750a4'),
  },
  {
    value: 2,
    label: 'Berk Aydın',
    description: 'berk@example.com',
    avatar: face('#0b7a75'),
  },
  {
    value: 3,
    label: 'Chloé Martin',
    description: 'chloe@example.com',
    avatar: face('#b3541e'),
  },
  {
    value: 4,
    label: 'Deniz Şahin',
    description: 'deniz@example.com',
    avatar: face('#3b6fb6'),
  },
  {
    value: 5,
    label: 'Émile Roux',
    description: 'emile@example.com',
    avatar: face('#8a3a6b'),
  },
]
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MAutocomplete label="Assign to" placeholder="Name or address" clearable :options="people" :model-value="2" />
  </div>
</template>
