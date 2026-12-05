<script setup lang="ts">
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  builds: 8 + day * 17 % 23,
  failed: day % 7 === 3
    ? 2
    : 0,
}))
</script>

<template>
  <MLineChart label="Deployments" :data="data" x="date" series="builds" :height="200">
    <template #tooltip="{ row, title, items }">
      <div class="flex items-center gap-2">
        <MIcon :name="row.failed ? 'error' : 'check_circle'" :class="row.failed ? 'text-error' : 'text-success'" />
        <div>
          <div class="font-medium">
            {{ items[0]?.text }} builds
          </div>
          <div class="text-on-surface-variant">
            {{ title }} · {{ row.failed }} failed
          </div>
        </div>
      </div>
    </template>
  </MLineChart>
</template>
