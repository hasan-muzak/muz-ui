<template>
  <div class="flex flex-wrap items-center gap-4">
    <MKbd keys="mod+shift+p" :ui="{ key: 'rounded-md border-outline', separator: 'text-tertiary', text: 'font-semibold' }" />
    <MKbd keys="ctrl+enter" separator="then" :ui="{ name: 'uppercase', separator: 'px-1 italic' }" />
  </div>
</template>
