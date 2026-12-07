<script setup lang="ts">
import { signups } from './steps'
</script>

<template>
  <MFunnelChart :steps="signups" orientation="vertical" label="Signups this week" class="w-full max-w-xl" />
</template>
