<script setup lang="ts">
import { useClipboard } from '@vueuse/core'
import { ref } from 'vue'

const link = 'https://acme.dev/join/8f3k'
const code = ref('')
const { copy, copied } = useClipboard()
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField label="Invite link" readonly :model-value="link">
      <template #trailing>
        <MButton :icon="copied ? 'check' : 'content_copy'" aria-label="Copy the link" @click="copy(link)" />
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
        <kbd class="rounded-xs border border-outline-variant px-1.5 font-mono text-label-sm">/</kbd>
      </template>
    </MTextField>
  </div>
</template>
