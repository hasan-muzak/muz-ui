<script setup lang="ts">
import { ref } from 'vue'

const code = ref('')
</script>

<template>
  <MOtpField v-model="code" label="Code" description="We have sent it to your phone." />
</template>
