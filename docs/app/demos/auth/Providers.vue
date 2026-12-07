<script setup lang="ts">
import type { AuthProvider } from '@badelellc/ui'
import { fakeServer } from './api'

// Ours by name, ours with a text of the app's, and two of the app's own.
const providers: (string | AuthProvider)[] = [
  'google',
  { id: 'microsoft', label: 'Microsoft 365' },
  { id: 'github', href: '#oauth/github' },
  'apple',
  {
    id: 'acme-id',
    label: 'Acme ID',
    // As icones.js.org copies it.
    logo: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#4f46e5"/><path d="M7 17l5-10 5 10M9 13h6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  { id: 'directory', label: 'Company directory', icon: 'domain' },
]
const chosen = ref('')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="h-[40rem] w-full overflow-hidden rounded-xl border border-outline-variant">
      <MAuth
        app-name="Acme"
        :providers="providers"
        provider-layout="grid"
        class="h-full min-h-0"
        @submit="fakeServer"
        @provider="(provider: AuthProvider) => chosen = provider.label ?? provider.id"
      />
    </div>
    <p class="text-xs text-on-surface-variant">
      Chosen: {{ chosen || 'Nothing yet' }}
    </p>
  </div>
</template>
