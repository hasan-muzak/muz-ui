<script setup lang="ts">
import { brands } from './brands'
</script>

<template>
  <MLogoCloud class="w-full" label="Trusted by teams at" :items="brands.slice(0, 5)" bordered />
</template>
