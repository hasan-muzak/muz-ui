<template>
  <MProvider :defaults="{ MButton: { variant: 'tonal', size: 'sm', color: 'tertiary' } }">
    <MButton>One</MButton>
    <MButton>Two</MButton>
    <MButton variant="filled">Explicit prop wins</MButton>
  </MProvider>
</template>
