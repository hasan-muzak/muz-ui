<script setup>
import { ref } from 'vue'

const events = ref(['deploy'])
</script>

<template>
  <MList v-model="events" multiple class="w-64" aria-label="Events">
    <MListItem value="deploy" title="Deployments" icon="rocket_launch" />
    <MListItem value="error" title="Errors" icon="bug_report" />
    <MListItem value="billing" title="Invoices" icon="receipt_long" />
  </MList>
</template>
