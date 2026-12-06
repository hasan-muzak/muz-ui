<script setup lang="ts">
import { quotes } from './people'

const current = ref(0)
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MTestimonials v-model:current="current" layout="carousel" look="soft" color="tertiary" :items="quotes.slice(0, 4)" />
    <p class="text-center text-xs text-on-surface-variant">
      Showing {{ current + 1 }} of 4
    </p>
  </div>
</template>
