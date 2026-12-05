<script setup lang="ts">
const keys = [
  'command',
  'option',
  'control',
  'shift',
  'capslock',
  'enter',
  'tab',
  'backspace',
  'space',
  'up',
  'down',
  'left',
  'right',
  'escape',
  'delete',
  'home',
  'end',
  'pageup',
  'pagedown',
  'F5',
  'A',
  '/',
]
</script>

<template>
  <div class="flex max-w-md flex-wrap items-center justify-center gap-2">
    <MKbd v-for="key in keys" :key="key" :keys="key" />
  </div>
</template>
