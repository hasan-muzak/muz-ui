<script setup lang="ts">
import { signups } from './steps'

const colored = signups.map((step, index) => index === signups.length - 1
  ? { ...step, color: 'success' as const }
  : step)
</script>

<template>
  <div class="grid w-full max-w-xl gap-8">
    <MFunnelChart :steps="signups" color="tertiary" :height="120" label="In the tertiary colour" />
    <MFunnelChart :steps="colored" :color="4" :height="120" label="The last step in its own colour" />
  </div>
</template>
