<script setup lang="ts">
import { ref } from 'vue'

const fields = ref([
  { id: 'name', title: 'Name', shown: true },
  { id: 'email', title: 'Email', shown: true },
  { id: 'plan', title: 'Plan', shown: false },
  { id: 'joined', title: 'Joined', shown: true },
])
</script>

<template>
  <MSortableList v-model="fields" handle label="Columns" class="max-w-sm">
    <template #item="{ item }">
      <MSwitch v-model="item.shown" :label="item.title" size="sm" class="w-full justify-between" />
    </template>
  </MSortableList>
</template>
