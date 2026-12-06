<script setup lang="ts">
import { brands } from './brands'
</script>

<template>
  <MLogoCloud class="w-full" layout="grid" :columns="4" label="Backed by the teams behind" :items="brands.slice(0, 7)" bordered>
    <template #after>
      <a href="#grid" class="flex flex-col items-center gap-1 rounded-xs text-center text-sm focus-ring">
        <span class="font-medium">Your logo here</span>
        <span class="text-xs text-tone">Become a customer</span>
      </a>
    </template>
  </MLogoCloud>
</template>
