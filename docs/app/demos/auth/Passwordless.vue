<script setup lang="ts">
import type { AuthSubmit } from '@badelellc/ui'

/** The email gets a code; any six digits sign in. */
async function send({ step }: AuthSubmit) {
  await new Promise(resolve => setTimeout(resolve, 700))
  if (step === 'sign-in')
    return { step: 'otp' as const }
  return { step: 'sign-in' as const, notice: 'Signed in.' }
}
const resend = () => new Promise(resolve => setTimeout(resolve, 500))
</script>

<template>
  <div class="h-[36rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      app-name="Acme"
      :password="false"
      :sign-up="false"
      otp-channel="email"
      :providers="['passkey']"
      provider-position="bottom"
      class="h-full min-h-0"
      @submit="send"
      @resend="resend"
    />
  </div>
</template>
