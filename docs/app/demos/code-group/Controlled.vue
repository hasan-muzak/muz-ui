<script setup lang="ts">
import { ref } from 'vue'

const files = [
  { name: 'server/api/users.get.ts', label: 'users.get.ts', code: `export default defineEventHandler(() => useUsers())` },
  { name: 'server/utils/users.ts', label: 'users.ts', code: `export function useUsers() {\n  return [{ id: '1', name: 'Ada' }]\n}` },
]
const file = ref('server/utils/users.ts')
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MCodeGroup v-model="file" :files="files" />
    <p class="text-sm text-on-surface-variant">
      Selected: <code>{{ file }}</code>
    </p>
  </div>
</template>
