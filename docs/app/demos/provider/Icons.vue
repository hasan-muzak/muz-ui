<template>
  <MProvider :icons="{ style: 'rounded', weight: 300 }">
    <MIcon name="home" :size="28" />
    <MIcon name="settings" :size="28" />
    <MButton icon="star" variant="tonal">Rounded, light</MButton>
  </MProvider>
  <MProvider :icons="{ style: 'sharp', weight: 600, fill: true }" shape="sharp">
    <MIcon name="home" :size="28" />
    <MIcon name="settings" :size="28" />
    <MButton icon="star" variant="tonal">Sharp, bold, filled</MButton>
  </MProvider>
</template>
