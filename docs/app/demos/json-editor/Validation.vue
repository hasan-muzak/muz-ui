<script setup lang="ts">
import { ref } from 'vue'

const json = ref(`{
  "event": "invoice.paid",
  "amount": 4200,
  "currency": "EUR",
}`)
</script>

<template>
  <MJsonEditor v-model="json" label="Webhook body" :min-height="120" class="w-full" />
</template>
