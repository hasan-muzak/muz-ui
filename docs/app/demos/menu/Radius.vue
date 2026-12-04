<template>
  <MMenu v-for="value in ['none', 'md', 'xl']" :key="value" :radius="value" :items="[{ title: 'Profile', icon: 'person' }, { title: 'Settings', icon: 'settings' }]">
    <template #trigger>
      <MButton variant="outlined">
        {{ value }}
      </MButton>
    </template>
  </MMenu>
</template>
