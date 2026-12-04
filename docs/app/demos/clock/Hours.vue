<script setup lang="ts">
import { ref } from 'vue'

const time = ref<string | null>('21:05')
</script>

<template>
  <div class="flex flex-wrap items-center justify-center gap-8">
    <MClock v-model="time" bordered :hour12="false" />
    <MClock v-model="time" variant="dial" bordered :hour12="false" />
    <MClock v-model="time" bordered locale="tr" />
  </div>
</template>
