<script setup lang="ts">
import { items, sections } from './app'
import Frame from './Frame.vue'

const folded = ref(true)
const page = ref('reports')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MSwitch v-model="folded" label="Collapsed" />
    <div class="grid w-full gap-3 lg:grid-cols-2">
      <Frame inset>
        <MSidebar v-model="page" v-model:collapsed="folded" :sections="sections" />
      </Frame>
      <Frame>
        <MSidebar v-model:collapsed="folded" :items="items" variant="bordered" model-value="workers" />
      </Frame>
    </div>
  </div>
</template>
