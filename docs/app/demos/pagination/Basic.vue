<script setup lang="ts">
import { ref } from 'vue'

const page = ref(1)
</script>

<template>
  <MPagination v-model:page="page" :total="248" />
</template>
