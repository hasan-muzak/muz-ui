<script setup lang="ts">
const face = (colour: string): string => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" fill="${colour}"/><circle cx="12" cy="9.5" r="4" fill="white"/><ellipse cx="12" cy="21" rx="7.5" ry="6" fill="white"/></svg>`)}`
const people = [
  {
    name: 'Ada Lovelace',
    src: face('#6750a4'),
  },
  {
    name: 'Alan Turing',
    src: face('#0b7a75'),
  },
  { name: 'Grace Hopper', color: 'primary' as const },
  {
    name: 'Deniz Şahin',
    src: face('#b3541e'),
  },
  { name: 'Émile Roux', color: 'success' as const },
  {
    name: 'Berk Aydın',
    src: face('#3b6fb6'),
  },
  { name: 'Chloé Martin', color: 'tertiary' as const },
]
</script>

<template>
  <MAvatarGroup :avatars="people" :max="4" size="lg" aria-label="Members">
    <template #avatar="{ avatar }">
      <MTooltip :text="avatar.name ?? ''">
        <MAvatar as="button" :src="avatar.src" :name="avatar.name" :color="avatar.color" />
      </MTooltip>
    </template>
  </MAvatarGroup>
  <MAvatarGroup size="lg">
    <MAvatar name="Ada Lovelace" color="primary" status="success" />
    <MAvatar name="Alan Turing" color="info" status="success" />
    <MAvatar name="Grace Hopper" color="tertiary" />
  </MAvatarGroup>
</template>
