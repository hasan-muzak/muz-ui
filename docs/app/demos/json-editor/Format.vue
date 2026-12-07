<script setup lang="ts">
import { ref } from 'vue'

const json = ref('{"id":42,"tags":["new","vip"],"address":{"city":"İzmir","zip":"35000"}}')
const value = ref<unknown>()
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MJsonEditor v-model="json" label="Customer" :indent="4" format-on-blur :min-height="120" @change="value = $event" />
    <p class="text-xs text-on-surface-variant">
      Parsed: {{ value === undefined ? 'nothing typed yet' : JSON.stringify(value) }}
    </p>
  </div>
</template>
