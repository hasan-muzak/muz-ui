<script setup lang="ts">
import { ref } from 'vue'

const picked = ref(['vue'])
const options = [
  { value: 'vue', label: 'Vue', icon: 'code' },
  { value: 'nuxt', label: 'Nuxt', icon: 'deployed_code' },
  {
    value: 'vite',
    label: 'Vite',
    icon: 'bolt',
    ui: { label: 'text-tertiary' },
  },
]
</script>

<template>
  <div class="grid gap-4">
    <!-- `chip*` reaches every chip in the group; an option's own `ui` comes after it. -->
    <MChipGroup
      v-model="picked"
      multiple
      label="Stack"
      :options="options"
      :ui="{ chip: 'rounded-full', chipLabel: 'font-semibold', chipCheck: 'text-tertiary' }"
    />
    <div class="flex flex-wrap gap-2">
      <MChip label="Ada Lovelace" avatar="Ada Lovelace" removable :ui="{ avatarInitials: 'font-bold', removeIcon: 'text-error' }" />
      <MChip label="Filters" icon="tune" trailing-icon="expand_more" :ui="{ icon: 'text-primary', trailingIcon: 'opacity-60' }" />
    </div>
  </div>
</template>
