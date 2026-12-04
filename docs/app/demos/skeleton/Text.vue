<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <div class="grid w-full max-w-sm gap-3">
    <MSwitch v-model="loading" label="Loading" />
    <h3 class="text-xl font-medium">
      <MSkeleton v-if="loading" class="w-40" />
      <template v-else>
        Bananas
      </template>
    </h3>
    <p class="text-sm">
      <MSkeleton v-if="loading" :lines="3" />
      <template v-else>
        A banana is a long fruit that grows in bunches. It is picked green and turns yellow on its way, so it arrives ripe and not soft. There are about a thousand kinds.
      </template>
    </p>
  </div>
</template>
