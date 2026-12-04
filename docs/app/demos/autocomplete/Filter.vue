<script setup lang="ts">
const codes = [
  'TR-34',
  'TR-35',
  'TR-06',
  'DE-BE',
  'DE-BY',
  'FR-75',
]

function startsWith(option: { value: unknown }, search: string) {
  return String(option.value).startsWith(search.toUpperCase())
}
</script>

<template>
  <div class="grid w-full max-w-xs gap-4">
    <MAutocomplete label="Starts with" :options="codes" :filter="startsWith" />
  </div>
</template>
