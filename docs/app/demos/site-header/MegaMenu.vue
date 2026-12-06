<script setup lang="ts">
import { shortItems } from './items'
</script>

<template>
  <div class="isolate h-[34rem] w-full overflow-hidden rounded-xl border border-outline-variant bg-background">
    <MSiteHeader :items="shortItems" brand="Acme" logo="deployed_code" collapse="sm" :sticky="false">
      <template #actions>
        <MButton variant="text" size="sm" href="#sign-in">
          Sign in
        </MButton>
        <MButton size="sm" trailing-icon="arrow_forward" href="#start">
          Get started
        </MButton>
      </template>
    </MSiteHeader>
  </div>
</template>
