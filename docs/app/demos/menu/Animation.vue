<template>
  <MMenu disable-animation :items="[{ title: 'Profile', icon: 'person' }, { title: 'Settings', icon: 'settings' }]">
    <template #trigger>
      <MButton variant="outlined">
        No animation
      </MButton>
    </template>
  </MMenu>
</template>
