<template>
  <MProvider
    :defaults="{ MButton: { variant: 'outlined', size: 'lg' } }"
    :tokens="{ 'color-primary': '#00b96b', 'color-on-primary': '#ffffff', 'shape-full': '6px' }"
  >
    <MButton>Uses the defaults</MButton>
    <MButton variant="filled" icon="eco">Overrides one</MButton>
  </MProvider>
</template>
