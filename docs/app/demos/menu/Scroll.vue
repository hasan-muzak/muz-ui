<script setup>
import { ref } from 'vue'

const hour = ref(14)
</script>

<template>
  <MMenu v-model="hour" class="max-h-56">
    <template #trigger>
      <MButton variant="outlined" trailing-icon="arrow_drop_down">
        {{ hour }}:00
      </MButton>
    </template>
    <MListItem v-for="n in 24" :key="n" :value="n - 1" :title="`${n - 1}:00`" />
  </MMenu>
</template>
