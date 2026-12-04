<script setup lang="ts">
import { ref } from 'vue'

const query = ref('istan')
const texts = ['İstanbul, Türkiye', 'Islamabad, Pakistan', 'Ulaanbaatar, Mongolia']
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField v-model="query" type="search" label="Search" />
    <ul class="grid gap-1 text-body-md">
      <li v-for="text in texts" :key="text">
        <MHighlight :text="text" :query="query" />
      </li>
    </ul>
  </div>
</template>
