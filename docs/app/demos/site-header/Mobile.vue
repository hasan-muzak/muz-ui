<script setup lang="ts">
import { items } from './items'
</script>

<template>
  <!-- As wide as a phone. Press the menu button. -->
  <div class="isolate h-[20rem] w-[24rem] max-w-full overflow-hidden rounded-xl border border-outline-variant bg-background">
    <MSiteHeader :items="items" look="lined" brand="Acme" logo="deployed_code" :sticky="false">
      <template #narrow-actions>
        <MButton size="sm" href="#start">
          Start
        </MButton>
      </template>
      <template #actions>
        <MButton variant="outlined" href="#sign-in">
          Sign in
        </MButton>
        <MButton href="#start">
          Start for free
        </MButton>
      </template>
    </MSiteHeader>
  </div>
</template>
