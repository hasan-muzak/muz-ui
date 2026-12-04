<script setup lang="ts">
import { ref } from 'vue'

const open = ref<string | undefined>('shipping')
</script>

<template>
  <div class="flex gap-2">
    <MButton size="sm" variant="tonal" @click="open = 'payment'">
      Go to payment
    </MButton>
    <MButton size="sm" variant="text" @click="open = undefined">
      Close
    </MButton>
  </div>
  <MAccordion v-model="open">
    <MAccordionItem value="shipping" title="Shipping" content="Where should we send it?" />
    <MAccordionItem value="payment" title="Payment" content="How would you like to pay?" />
  </MAccordion>
</template>
