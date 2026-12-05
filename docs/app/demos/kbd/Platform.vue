<template>
  <div class="grid grid-cols-[auto_auto_auto] items-center gap-x-6 gap-y-3 text-xs">
    <span />
    <span>Mac</span>
    <span>Others</span>
    <template v-for="keys in ['mod+s', 'ctrl+c', 'alt+up', 'meta+l']" :key="keys">
      <code>{{ keys }}</code>
      <span><MKbd :keys="keys" platform="mac" /></span>
      <span><MKbd :keys="keys" platform="other" /></span>
    </template>
  </div>
</template>
