<script setup lang="ts">
import { fakeServer } from './api'
</script>

<template>
  <div class="h-[40rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      app-name="Acme"
      layout="card"
      :providers="['google', 'github']"
      remember
      class="h-full min-h-0"
      :ui="{
        title: 'font-semibold tracking-tight',
        forgotLink: 'font-medium',
        provider: 'rounded-full',
        providerLabel: 'font-semibold',
        inputLabel: 'font-medium',
        submit: 'rounded-full',
        dividerLabel: 'uppercase tracking-wide',
      }"
      @submit="fakeServer"
    />
  </div>
</template>
