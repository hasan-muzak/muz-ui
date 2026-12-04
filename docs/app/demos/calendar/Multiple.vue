<script setup lang="ts">
import { ref } from 'vue'

const days = ref(['2026-12-08', '2026-12-10', '2026-12-15'])
</script>

<template>
  <MCalendar v-model="days" selection="multiple" bordered />
</template>
