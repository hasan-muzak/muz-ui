<script setup>
const plans = [
  {
    value: 'free',
    label: 'Free',
    price: '$0',
    content: 'One project and 1 GB of storage.',
  },
  {
    value: 'pro',
    label: 'Pro',
    price: '$20',
    content: 'Unlimited projects and 100 GB of storage.',
  },
  {
    value: 'team',
    label: 'Team',
    price: '$60',
    content: 'Everything in Pro, with roles and an audit log.',
  },
]
</script>

<template>
  <MTabs :items="plans" class="w-full max-w-md" aria-label="Plans">
    <template #panel="{ item }">
      <strong class="text-sm">{{ item.price }}</strong>
      <p>{{ item.content }}</p>
    </template>
  </MTabs>
</template>
