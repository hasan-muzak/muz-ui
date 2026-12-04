<script setup lang="ts">
import { watchDebounced } from '@vueuse/core'
import { ref } from 'vue'

const name = ref('')
const checking = ref(false)
const taken = ref(false)

watchDebounced(name, () => {
  taken.value = name.value === 'acme'
  checking.value = false
}, { debounce: 800 })
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField
      v-model="name"
      label="Subdomain"
      suffix=".acme.dev"
      :loading="checking"
      :trailing-icon="!checking && name && !taken ? 'check_circle' : undefined"
      :error="!checking && taken ? `${name} is taken.` : undefined"
      description="Try acme, which is taken."
      @update:model-value="checking = true"
    />
  </div>
</template>
