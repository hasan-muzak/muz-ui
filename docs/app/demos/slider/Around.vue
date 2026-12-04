<script setup lang="ts">
import { ref } from 'vue'

const volume = ref(60)
const red = ref(120)
</script>

<template>
  <div class="grid w-full max-w-sm gap-8">
    <MSlider v-model="volume" aria-label="Volume" icon="volume_down" trailing-icon="volume_up" />
    <MSlider v-model="red" label="Red" color="error" :max="255">
      <template #trailing>
        <MNumberField v-model="red" size="sm" class="w-20" aria-label="Red" :min="0" :max="255" />
      </template>
    </MSlider>
  </div>
</template>
