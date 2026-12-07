<script setup lang="ts">
import type { AuthOtpChannel, AuthStep } from '@badelellc/ui'
import { ref } from 'vue'

const steps: AuthStep[] = [
  'sign-in',
  'sign-up',
  'forgot',
  'reset',
  'otp',
  'magic-link',
  'check-email',
  'sso',
]
const step = ref<AuthStep>('sign-in')
const channel = ref<AuthOtpChannel>('app')
const state = ref('none')
const states = [
  { value: 'none', label: 'Ready' },
  { value: 'loading', label: 'Busy (loading)' },
  { value: 'invalid-credentials', label: 'Wrong password' },
  { value: 'rate-limited', label: 'Too many attempts' },
  { value: 'locked', label: 'Account locked' },
  { value: 'expired', label: 'Link expired' },
  { value: 'network', label: 'Offline' },
]

/** Never answers: the page stays in its busy state, as while a server thinks. */
const wait = () => new Promise(() => {})
</script>

<template>
  <div class="flex w-full flex-col items-center gap-6">
    <div class="flex flex-wrap items-end justify-center gap-3">
      <MSelect v-model="step" label="Step" :options="steps" class="w-40" />
      <MSelect v-model="channel" label="Code from" :options="['app', 'email', 'sms']" class="w-32" />
      <MSelect v-model="state" label="State" :options="states" class="w-48" />
    </div>
    <div class="w-full max-w-sm rounded-2xl border border-outline-variant bg-surface p-8">
      <MAuth
        v-model:step="step"
        layout="plain"
        app-name="Acme"
        email="ada@example.com"
        :otp-channel="channel"
        :loading="state === 'loading'"
        :error="state === 'none' || state === 'loading' ? undefined : state"
        :providers="['google', 'github']"
        remember
        magic-link
        ask-name
        @submit="wait"
      />
    </div>
  </div>
</template>
