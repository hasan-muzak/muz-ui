<script setup lang="ts">
import { stories } from './brands'
</script>

<template>
  <MLogoCloud class="w-full" layout="list" look="cards" title="How teams ship with Acme" :items="stories" />
</template>
