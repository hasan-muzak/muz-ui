<script setup lang="ts">
import { acmeLogo, columns, legal, social } from './site'

async function subscribe(): Promise<void> {
  await new Promise(resolve => setTimeout(resolve, 800))
}
</script>

<template>
  <MSiteFooter
    class="w-full"
    brand="Acme"
    :logo="acmeLogo"
    description="The platform for teams that ship. Deploy, observe and scale from one place."
    :columns="columns"
    :social="social"
    newsletter
    :on-subscribe="subscribe"
    :status="{ href: 'https://example.com/status' }"
    copyright="© 2026 Acme, Inc."
    :legal="legal"
    scheme-switch
    wordmark
  />
</template>
