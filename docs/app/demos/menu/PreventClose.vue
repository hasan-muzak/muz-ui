<script setup>
import { ref } from 'vue'

const zoom = ref(100)
const reason = ref('')
</script>

<template>
  <MMenu @close="event => reason = event.detail.reason">
    <template #trigger>
      <MButton variant="outlined" trailing-icon="arrow_drop_down">
        Zoom: {{ zoom }}%
      </MButton>
    </template>
    <MListItem title="Larger" icon="zoom_in" :close-on-select="false" @click="zoom += 10" />
    <MListItem title="Smaller" icon="zoom_out" :close-on-select="false" @click="zoom -= 10" />
    <MListItem title="Reset" inset @click="zoom = 100" />
  </MMenu>
  <span v-if="reason" class="text-xs">Closed by: {{ reason }}</span>
</template>
