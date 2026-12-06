<template>
  <!-- `to` is a link of the app: NuxtLink here, RouterLink in a Vue app. -->
  <MButton to="/components/icon" variant="tonal" trailing-icon="arrow_forward">
    Icon page
  </MButton>

  <!-- An address outside the app works with `to` too. -->
  <MButton to="https://m3.material.io" target="_blank" variant="outlined" trailing-icon="open_in_new">
    Material 3
  </MButton>

  <!-- `href` is always a plain anchor. -->
  <MButton href="#links-and-routing" variant="text">
    Anchor
  </MButton>
</template>
