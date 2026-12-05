<script setup lang="ts">
const rows = [
  ['acme.dev/*', 'website', '12,480'],
  ['api.acme.dev/*', 'gateway', '8,102'],
  ['img.acme.dev/*', 'images', '391'],
]
</script>

<template>
  <MCard class="w-full max-w-2xl" title="Routes" divided flush>
    <template #actions>
      <MButton icon="add">
        Add route
      </MButton>
    </template>
    <div class="overflow-x-auto">
      <table class="w-full text-start text-xs/4">
        <thead class="bg-on-surface/4 text-on-surface-variant">
          <tr>
            <th v-for="name in ['Route', 'Worker', 'Requests']" :key="name" class="px-4 py-2.5 text-start font-medium last:text-end">
              {{ name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row[0]" class="border-t border-outline-variant">
            <td v-for="(cell, index) in row" :key="index" class="px-4 py-3 first:font-mono last:text-end last:tabular-nums">
              {{ cell }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <template #footer>
      <span class="text-on-surface-variant">3 routes</span>
    </template>
  </MCard>
</template>
