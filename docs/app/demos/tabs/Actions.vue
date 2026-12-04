<script setup>
import { ref } from 'vue'

const tabs = ref([1, 2])
const current = ref(1)

function add() {
  current.value = Math.max(...tabs.value) + 1
  tabs.value.push(current.value)
}
</script>

<template>
  <MTabs v-model="current" class="w-full max-w-md" aria-label="Queries">
    <MTab v-for="tab in tabs" :key="tab" :value="tab" :label="`Query ${tab}`" />
    <template #actions>
      <MButton variant="text" size="sm" icon="add" aria-label="New query" @click="add" />
    </template>
  </MTabs>
</template>
