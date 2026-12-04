<script setup>
import { ref } from 'vue'

const options = { newest: 'Newest first', oldest: 'Oldest first', name: 'By name' }
const sort = ref('oldest')
</script>

<template>
  <MMenu v-model="sort">
    <template #trigger>
      <MButton variant="outlined" icon="sort">
        {{ options[sort] }}
      </MButton>
    </template>
    <MListItem v-for="(title, value) in options" :key="value" :value="value" :title="title" />
  </MMenu>
</template>
