<script setup lang="ts">
import { brands } from './brands'
</script>

<template>
  <div class="flex w-full flex-col gap-10">
    <MLogoCloud label="Trusted by teams at" :items="brands" marquee bordered />
    <MLogoCloud look="plain" label="And thousands more" :items="[...brands, ...brands]" marquee :rows="2" :duration="30" />
  </div>
</template>
