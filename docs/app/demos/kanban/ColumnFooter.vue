<script setup lang="ts">
import { ref } from 'vue'
import { sprint } from './tasks'

const columns = ref(sprint())
let next = 100

function add(key: string | number): void {
  const column = columns.value.find(each => each.key === key)!
  column.items = [
    ...column.items,
    { id: next++, title: `New card ${next - 100}` },
  ]
}
</script>

<template>
  <MKanban v-model="columns" label="Sprint" empty-text="Drop a card here">
    <template #column-footer="{ column }">
      <MButton variant="text" size="sm" icon="add" class="w-full justify-start" @click="add(column.key)">
        Add a card
      </MButton>
    </template>
  </MKanban>
</template>
