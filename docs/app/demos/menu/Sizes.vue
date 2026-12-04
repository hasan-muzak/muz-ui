<template>
  <MMenu v-for="value in ['sm', 'md', 'lg']" :key="value" :size="value" :items="[{ title: 'Profile', icon: 'person' }, { title: 'Settings', icon: 'settings' }]">
    <template #trigger>
      <MButton variant="outlined">
        {{ value }}
      </MButton>
    </template>
  </MMenu>
</template>
