<script setup>
import { ref } from 'vue'

const wifi = ref(true)
const bluetooth = ref(false)
</script>

<template>
  <MList class="w-72">
    <MListItem as="label" title="Wi-Fi" icon="wifi">
      <template #trailing>
        <MSwitch v-model="wifi" size="sm" aria-label="Wi-Fi" />
      </template>
    </MListItem>
    <MListItem as="label" title="Bluetooth" icon="bluetooth">
      <template #trailing>
        <MSwitch v-model="bluetooth" size="sm" aria-label="Bluetooth" />
      </template>
    </MListItem>
  </MList>
</template>
