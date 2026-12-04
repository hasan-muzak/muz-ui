<template>
  <MProvider :tokens="{ 'color-primary': '#00b96b', 'color-on-primary': '#ffffff', 'shape-full': '2px' }">
    <MButton>Brand colour</MButton>
    <MButton variant="outlined">Brand outline</MButton>
  </MProvider>
  <MButton>Outside</MButton>
</template>
