<script setup lang="ts">
import { ref } from 'vue'

const filters = ref(['Country: Germany', 'Plan: Pro', 'Seats: over 10'])
</script>

<template>
  <MChip
    v-for="filter in filters"
    :key="filter"
    active
    removable
    :label="filter"
    @remove="filters = filters.filter(item => item !== filter)"
  />
  <MButton v-if="filters.length" variant="text" size="sm" @click="filters = []">
    Clear all
  </MButton>
  <MButton v-else variant="text" size="sm" @click="filters = ['Country: Germany', 'Plan: Pro', 'Seats: over 10']">
    Reset
  </MButton>
</template>
