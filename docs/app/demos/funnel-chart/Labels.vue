<script setup lang="ts">
import { signups } from './steps'
</script>

<template>
  <div class="grid w-full max-w-xl gap-8">
    <MFunnelChart :steps="signups" :labels="['value', 'conversion']" :height="120" label="Value and conversion" />
    <MFunnelChart :steps="signups" :labels="['share', 'drop']" :height="120" label="Share and drop" />
    <MFunnelChart :steps="signups" :labels="false" :height="120" label="Names only" />
  </div>
</template>
