<template>
  <MMenu v-for="value in [0, 2, 5]" :key="value" :elevation="value" bordered :items="[{ title: 'Profile', icon: 'person' }, { title: 'Settings', icon: 'settings' }]">
    <template #trigger>
      <MButton variant="outlined">
        {{ value }}
      </MButton>
    </template>
  </MMenu>
</template>
