<script setup lang="ts">
import { ref } from 'vue'

const number = ref('')
const code = ref('')

const isAmex = (digits: string) => /^3[47]/.test(digits)
function card(digits: string) {
  return isAmex(digits)
    ? '#### ###### #####'
    : '#### #### #### ####'
}
</script>

<template>
  <form class="grid w-full max-w-xs grid-cols-2 gap-4" @submit.prevent>
    <MTextField v-model="number" label="Card number" icon="credit_card" :mask="card" unmasked autocomplete="cc-number" class="col-span-2" />
    <MTextField label="Expires" mask="##/##" placeholder="MM/YY" autocomplete="cc-exp" />
    <MTextField v-model="code" label="Security code" :mask="isAmex(number) ? '####' : '###'" autocomplete="cc-csc" />
    <p class="col-span-2 text-body-sm text-on-surface-variant">
      The model is <code>{{ number || 'empty' }}</code>
    </p>
  </form>
</template>
