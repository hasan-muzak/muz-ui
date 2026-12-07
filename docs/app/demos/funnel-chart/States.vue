<script setup lang="ts">
import { signups } from './steps'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full max-w-xl gap-6">
    <MSwitch v-model="loading" label="Loading" />
    <MFunnelChart :steps="loading ? null : signups" :loading="loading" :height="120" label="Signups" />
    <MFunnelChart :steps="[]" :height="120" label="No signups" empty-text="No signups yet" />
  </div>
</template>
