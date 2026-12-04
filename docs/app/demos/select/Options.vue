<script setup lang="ts">
const roles = [
  {
    value: 'viewer',
    label: 'Viewer',
    icon: 'visibility',
    description: 'Can read everything',
  },
  {
    value: 'editor',
    label: 'Editor',
    icon: 'edit',
    description: 'Can change content',
  },
  {
    value: 'admin',
    label: 'Admin',
    icon: 'shield_person',
    description: 'Can change settings and members',
  },
]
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
const regions = [
  {
    label: 'Europe',
    options: [
      { value: 'fra', label: 'Frankfurt', trailing: '12 ms' },
      { value: 'lhr', label: 'London', trailing: '19 ms' },
    ],
  },
  {
    label: 'America',
    options: [
      { value: 'iad', label: 'Virginia', trailing: '96 ms' },
      { value: 'sfo', label: 'San Francisco', trailing: '154 ms' },
    ],
  },
]
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MSelect label="Role" :options="roles" model-value="editor" />
    <MSelect label="Owner" :options="people" :model-value="1" />
    <MSelect label="Region" :options="regions" model-value="fra" />
  </div>
</template>
