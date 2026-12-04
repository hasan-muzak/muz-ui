<script setup lang="ts">
import { watchDebounced } from '@vueuse/core'
import { ref } from 'vue'

const country = ref<string | null>(null)
const search = ref('')
const options = ref<string[]>([])
const loading = ref(false)

// Stands for your server.
const all = [
  'Austria',
  'Belgium',
  'Denmark',
  'Finland',
  'France',
  'Germany',
  'Greece',
  'Italy',
  'Norway',
  'Poland',
  'Portugal',
  'Spain',
  'Sweden',
  'Switzerland',
  'Türkiye',
]
async function find(text: string) {
  await new Promise(resolve => setTimeout(resolve, 600))
  return all.filter(name => name.toLowerCase().includes(text.toLowerCase()))
}

watchDebounced(search, async (text) => {
  if (!text)
    return
  loading.value = true
  const found = await find(text)
  // An answer to an earlier question can come last.
  if (text !== search.value)
    return
  options.value = found
  loading.value = false
}, { debounce: 250 })
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MAutocomplete
      v-model="country"
      v-model:search="search"
      label="Country"
      :options="options"
      :filter="false"
      :loading="loading"
      :empty-text="search ? 'Nothing found' : 'Type a name'"
    />
  </div>
</template>
