<template>
  <!-- A class on the component lands on the root and wins over the theme. -->
  <MButton class="px-8 uppercase tracking-widest">Wide</MButton>

  <!-- `ui` reaches the inner parts. -->
  <MButton variant="tonal" icon="bolt" :ui="{ root: 'rounded-md', icon: 'text-warning', label: 'font-mono' }">
    Custom parts
  </MButton>
</template>
