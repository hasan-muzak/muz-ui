<script setup lang="ts">
const inset = ref(true)
const thin = ref(true)
</script>

<template>
  <div class="grid grid-cols-2 items-center gap-x-10 gap-y-4">
    <MSwitch v-model="inset" label="inset" />
    <MSwitch v-model="thin" track="thin" label="thin" />
    <MSwitch v-model="inset" label="With icons" checked-icon="check" unchecked-icon="close" />
    <MSwitch v-model="thin" track="thin" label="With icons" checked-icon="check" unchecked-icon="close" />
    <MSwitch label="Loading" loading :model-value="true" />
    <MSwitch track="thin" label="Loading" loading :model-value="true" />
    <MSwitch label="Disabled" disabled />
    <MSwitch track="thin" label="Disabled" disabled />
  </div>
</template>
