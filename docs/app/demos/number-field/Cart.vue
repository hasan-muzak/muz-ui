<script setup lang="ts">
import { computed, ref } from 'vue'

const cart = ref([
  { name: 'Notebook', price: 12.5, amount: 2 as number | null },
  { name: 'Pencil', price: 1.2, amount: 10 as number | null },
])
const total = computed(() => cart.value.reduce((sum, item) => sum + item.price * (item.amount ?? 0), 0))
const money = new Intl.NumberFormat('en', { style: 'currency', currency: 'USD' })
</script>

<template>
  <div class="w-full max-w-sm divide-y divide-outline-variant rounded-lg border border-outline-variant">
    <div v-for="item in cart" :key="item.name" class="flex items-center gap-3 px-4 py-3">
      <div class="min-w-0 grow">
        <div class="truncate text-title-sm">
          {{ item.name }}
        </div>
        <div class="text-body-sm text-on-surface-variant">
          {{ money.format(item.price) }}
        </div>
      </div>
      <MNumberField v-model="item.amount" controls="split" size="sm" :min="0" :max="99" :aria-label="`Amount of ${item.name}`" class="w-24" />
    </div>
    <div class="flex justify-between px-4 py-3 text-title-sm">
      <span>Total</span>
      <span class="tabular-nums">{{ money.format(total) }}</span>
    </div>
  </div>
</template>
