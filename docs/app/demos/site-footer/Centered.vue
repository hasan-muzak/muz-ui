<script setup lang="ts">
import { acmeLogo, columns, legal, social } from './site'
</script>

<template>
  <MSiteFooter
    class="w-full"
    layout="centered"
    look="soft"
    color="tertiary"
    brand="Acme"
    :logo="acmeLogo"
    description="The platform for teams that ship."
    :columns="columns.slice(0, 2)"
    :social="social"
    copyright="© 2026 Acme, Inc."
    :legal="legal"
    wordmark
  />
</template>
