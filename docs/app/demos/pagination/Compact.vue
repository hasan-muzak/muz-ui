<script setup lang="ts">
import { ref } from 'vue'

const page = ref(1)
const pages = ref(1)
</script>

<template>
  <div class="flex flex-col gap-4">
    <MPagination v-model:page="page" :total="248" :numbers="false" edges />
    <MPagination v-model:page="pages" :total="248" :info="false" :siblings="2" size="sm" />
  </div>
</template>
