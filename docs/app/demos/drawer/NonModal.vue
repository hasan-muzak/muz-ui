<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('Invoice 1')
const open = ref(false)

function show(name: string) {
  selected.value = name
  open.value = true
}
</script>

<template>
  <MButton v-for="n in 3" :key="n" variant="tonal" @click="show(`Invoice ${n}`)">
    Invoice {{ n }}
  </MButton>
  <MDrawer v-model:open="open" :modal="false" size="sm" :title="selected">
    Pick another invoice: the drawer stays and shows that one.
  </MDrawer>
</template>
