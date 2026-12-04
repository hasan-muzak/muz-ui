<script setup lang="ts">
import { ref } from 'vue'

const balance = ref(-20)
</script>

<template>
  <MSlider v-model="balance" class="max-w-sm" label="Balance" show-value :min="-50" :max="50" :origin="0" :format="{ signDisplay: 'exceptZero' }" />
</template>
