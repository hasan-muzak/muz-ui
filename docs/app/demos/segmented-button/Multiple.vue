<script setup lang="ts">
import { ref } from 'vue'

const sizes = ref(['m', 'l'])
</script>

<template>
  <div class="grid justify-items-start gap-3">
    <MSegmentedButton
      v-model="sizes"
      multiple
      aria-label="Sizes"
      :options="[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }, { value: 'xl', label: 'XL' }]"
    />
    <p class="text-sm text-on-surface-variant">
      {{ sizes.length ? sizes.join(', ') : 'None' }}
    </p>
  </div>
</template>
