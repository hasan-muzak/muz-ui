<script setup lang="ts">
import { ref } from 'vue'

const page = ref(3)
const size = ref(10)
</script>

<template>
  <MPagination
    v-model:page="page"
    v-model:page-size="size"
    :total="248"
    :page-sizes="[10, 25, 50]"
    :ui="{
      info: 'font-medium text-on-surface',
      page: 'rounded-full',
      pageLabel: 'font-semibold',
      arrowIcon: 'text-primary',
      selectLabel: 'text-on-surface',
    }"
  />
</template>
