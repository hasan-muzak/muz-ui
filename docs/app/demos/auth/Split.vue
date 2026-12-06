<script setup lang="ts">
import { fakeServer } from './api'
</script>

<template>
  <div class="h-[44rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      layout="split"
      app-name="Acme"
      :providers="['google', 'github', 'apple', 'microsoft', 'sso']"
      class="h-full min-h-0"
      @submit="fakeServer"
    >
      <template #aside>
        <p class="text-2xl font-medium text-on-surface">
          Ship on Friday. Sleep on Friday.
        </p>
        <p>Deploys that roll back by themselves, for teams of every size.</p>
      </template>
    </MAuth>
  </div>
</template>
