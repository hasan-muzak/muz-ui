<script setup lang="ts">
const items = [
  {
    key: 'id',
    label: 'Invoice ID',
    value: 'in_1Pq8Xb2eZvKYlo2C',
    mono: true,
    copy: true,
  },
  { label: 'Customer', value: 'Acme Corporation' },
  { label: 'Amount', value: '$1,280.00' },
]
</script>

<template>
  <MCard title="Invoice" class="w-full max-w-lg">
    <!-- `copy*` reaches the copy button of a value: `copyButton` is the button inside it. -->
    <MDescriptionList
      :items="items"
      divided
      :ui="{
        label: 'text-[0.6875rem] tracking-wide uppercase',
        value: 'font-medium',
        copyButton: 'text-primary',
      }"
    />
  </MCard>
</template>
