<script setup lang="ts">
const items = [
  {
    value: 'general',
    icon: 'tune',
    title: 'General',
    content: 'Name, time zone and language.',
  },
  {
    value: 'members',
    icon: 'group',
    title: 'Members',
    content: 'Invite people and set their roles.',
  },
  {
    value: 'billing',
    icon: 'credit_card',
    title: 'Billing',
    content: 'Plan, payment method and invoices.',
    // One item's own parts come after those of the accordion.
    ui: { title: 'text-error' },
  },
]
</script>

<template>
  <MAccordion
    :items="items"
    model-value="members"
    :ui="{
      title: 'font-semibold',
      icon: 'text-primary',
      body: 'text-on-surface-variant',
    }"
  />
</template>
