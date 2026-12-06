<script setup lang="ts">
import { fakeServer } from './api'
</script>

<template>
  <div class="h-[46rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      app-name="Acme"
      align="center"
      tabs
      magic-link
      provider-position="bottom"
      :providers="['github', 'google', 'sso']"
      class="h-full min-h-0"
      @submit="fakeServer"
    />
  </div>
</template>
