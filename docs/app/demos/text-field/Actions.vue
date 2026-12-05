<script setup lang="ts">
import { ref } from 'vue'

const link = 'https://acme.dev/join/8f3k'
const code = ref('')
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField label="Invite link" readonly :model-value="link">
      <template #trailing>
        <MCopyButton :value="link" label="Copy the link" />
      </template>
    </MTextField>
    <MTextField v-model="code" label="Discount code">
      <template #trailing>
        <MButton :disabled="!code">
          Apply
        </MButton>
      </template>
    </MTextField>
    <MTextField type="search" aria-label="Search" placeholder="Search or jump to">
      <template #trailing>
        <MKbd keys="/" size="sm" />
      </template>
    </MTextField>
  </div>
</template>
