<script setup lang="ts">
import { ref } from 'vue'

const labels = ref(['bug', 'urgent'])
</script>

<template>
  <MCombobox
    v-model="labels"
    label="Labels"
    multiple
    class="w-full max-w-sm"
    :options="['bug', 'feature', 'urgent', 'docs']"
    :ui="{ tag: 'rounded-full', tagRemove: 'text-error', optionIcon: 'text-primary' }"
  />
</template>
