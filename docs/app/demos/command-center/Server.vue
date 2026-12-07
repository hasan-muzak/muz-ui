<script setup lang="ts">
import type { CommandItem } from '@badelellc/ui'

/** Stands in for a server that searches a million orders. */
const orders = Array.from({ length: 40 }, (_, index) => ({
  label: `Order #${4100 + index}`,
  description: `${(index * 37) % 9 + 1} items · ${['Paid', 'Shipped', 'Refunded'][index % 3]}`,
  icon: 'package_2',
  value: 4100 + index,
}))
const search = ref('')
const loading = ref(false)
const found = ref<CommandItem[]>([])
let timer: ReturnType<typeof setTimeout> | undefined
watch(search, (text) => {
  clearTimeout(timer)
  loading.value = !!text
  if (!text) {
    found.value = []
    return
  }
  timer = setTimeout(() => {
    found.value = orders.filter(order => order.label.includes(text.trim())).slice(0, 6)
    loading.value = false
  }, 600)
})
</script>

<template>
  <MCommandCenter
    v-model:search="search"
    :groups="found.length ? [{ label: 'Orders', items: found }] : []"
    ignore-filter
    :loading="loading"
    inline
    :ui="{ results: 'max-h-72' }"
    placeholder="Search orders by number, such as 41"
    empty-text="Type a number to search orders"
  />
</template>
