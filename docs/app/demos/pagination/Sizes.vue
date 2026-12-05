<script setup lang="ts">
import { ref } from 'vue'

const page = ref(3)
const pageSize = ref(25)
</script>

<template>
  <MPagination v-model:page="page" v-model:page-size="pageSize" :total="1248" :page-sizes="[10, 25, 50, 100]" />
</template>
