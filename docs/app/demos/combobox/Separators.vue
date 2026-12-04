<script setup lang="ts">
import { ref } from 'vue'

const addresses = ref(['ada@example.com'])
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MCombobox v-model="addresses" multiple label="Invite" placeholder="Addresses" :separators="[',', ';', ' ']" description="Paste a list of addresses." />
  </div>
</template>
