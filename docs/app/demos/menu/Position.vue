<template>
  <MMenu v-for="side in ['top', 'right', 'bottom', 'left']" :key="side" :side="side" :items="[{ title: 'First' }, { title: 'Second' }]">
    <template #trigger>
      <MButton variant="outlined">
        {{ side }}
      </MButton>
    </template>
  </MMenu>
</template>
