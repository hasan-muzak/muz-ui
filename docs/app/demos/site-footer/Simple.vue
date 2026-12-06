<script setup lang="ts">
import { acmeLogo, columns, legal, social } from './site'
</script>

<template>
  <MSiteFooter
    class="w-full"
    layout="simple"
    brand="Acme"
    :logo="acmeLogo"
    :columns="[columns[0]!]"
    :social="social.slice(0, 3)"
    :status="{ state: 'degraded' }"
    copyright="© 2026 Acme, Inc."
    :legal="legal"
  >
    <template #settings>
      <MSelect model-value="en" :options="[{ value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }]" size="sm" class="w-28" aria-label="Language" />
    </template>
  </MSiteFooter>
</template>
