<script setup lang="ts">
import { fakeServer } from './api'

const legal = [
  { label: 'Terms of Service', href: '#terms' },
  { label: 'Privacy Policy', href: '#privacy' },
]
</script>

<template>
  <!-- Try the password "wrong", the email locked@example.com, and the code 123456. -->
  <div class="h-[46rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      app-name="Acme"
      :providers="['google', 'github']"
      :legal="legal"
      remember
      class="h-full min-h-0"
      @submit="fakeServer"
    >
      <template #brand>
        <MIcon name="deployed_code" class="text-primary [--mz-icon-size:1.5rem]" />
        Acme
      </template>
      <template #actions>
        <MButton variant="text" size="sm" href="#help">
          Help
        </MButton>
      </template>
      <template #footer>
        © 2026 Acme, Inc.
      </template>
    </MAuth>
  </div>
</template>
