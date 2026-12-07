<script setup lang="ts">
import { ref } from 'vue'

const shipping = ref('standard')
</script>

<template>
  <MSegmentedButton
    v-model="shipping"
    block
    required
    aria-label="Shipping"
    :options="[{ value: 'standard', label: 'Standard', icon: 'local_shipping' }, { value: 'express', label: 'Express', icon: 'bolt' }, { value: 'pickup', label: 'Pick up', icon: 'storefront' }]"
  />
</template>
