<script setup lang="ts">
import { ref } from 'vue'

const sms = ref(false)
const app = ref(true)
</script>

<template>
  <MCheckbox v-model="sms" label="SMS verification" />
  <MCheckbox v-model="app" label="Authenticator app" />
</template>
