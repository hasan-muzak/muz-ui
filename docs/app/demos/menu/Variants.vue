<template>
  <MMenu v-for="value in ['inset', 'flush']" :key="value" :variant="value" :items="[{ title: 'Profile', icon: 'person' }, { title: 'Settings', icon: 'settings' }]">
    <template #trigger>
      <MButton variant="outlined">
        {{ value }}
      </MButton>
    </template>
  </MMenu>
</template>
