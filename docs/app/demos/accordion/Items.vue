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
    count: 12,
  },
  {
    value: 'billing',
    icon: 'credit_card',
    title: 'Billing',
    content: 'Plan, payment method and invoices.',
  },
]
</script>

<template>
  <MAccordion :items="items" model-value="members">
    <template #trailing="{ item }">
      {{ item.count }}
    </template>
  </MAccordion>
</template>
