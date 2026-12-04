<script setup lang="ts">
import { ref } from 'vue'

const license = ref('')
const pin = ref('')
</script>

<template>
  <div class="grid gap-6">
    <MOtpField v-model="license" label="Licence" characters="alphanumeric" uppercase :length="8" :group-size="4" placeholder="·" />
    <MOtpField v-model="pin" label="PIN" masked :length="4" />
  </div>
</template>
