<script setup lang="ts">
import { fakeServer } from './api'
</script>

<template>
  <div class="h-[44rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      layout="cover"
      app-name="Acme"
      align="center"
      :providers="['google', 'apple']"
      class="h-full min-h-0"
      @submit="fakeServer"
    >
      <template #visual>
        <div class="absolute inset-0 bg-[conic-gradient(from_210deg_at_30%_40%,var(--mz-color-tertiary),var(--mz-color-info),var(--mz-color-success),var(--mz-color-tertiary))] opacity-60 blur-3xl" />
      </template>
    </MAuth>
  </div>
</template>
