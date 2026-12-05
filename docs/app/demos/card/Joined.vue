<script setup lang="ts">
const plans = [
  {
    name: 'Free',
    text: 'To try it',
    price: 0,
    items: ['1 project', 'Community support'],
  },
  {
    name: 'Pro',
    text: 'For daily work',
    price: 20,
    recommended: true,
    items: ['10 projects', 'Own domain', 'Support by mail'],
  },
  {
    name: 'Team',
    text: 'For everyone',
    price: 60,
    items: ['As many projects as you like', 'Roles', 'Support by phone'],
  },
]
</script>

<template>
  <MCardGroup joined class="w-full" :min-width="180">
    <MCard v-for="plan in plans" :key="plan.name" :title="plan.name" :description="plan.text" :active="plan.recommended" :variant="plan.recommended ? 'tonal' : undefined">
      <template v-if="plan.recommended" #actions>
        <MBadge label="Popular" />
      </template>
      <div class="flex items-baseline gap-1">
        <span class="text-2xl/8 font-semibold">${{ plan.price }}</span>
        <span class="text-on-surface-variant">/ month</span>
      </div>
      <ul role="list" class="mt-3 grid gap-1.5">
        <li v-for="item in plan.items" :key="item" class="flex gap-2 [--mz-icon-size:1rem]">
          <MIcon name="check" class="mt-0.5 text-primary" />{{ item }}
        </li>
      </ul>
      <template #footer>
        <MButton class="w-full" :variant="plan.recommended ? 'filled' : 'outlined'">
          {{ plan.price ? `Choose ${plan.name}` : 'Your plan' }}
        </MButton>
      </template>
    </MCard>
  </MCardGroup>
</template>
