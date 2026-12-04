<script setup lang="ts">
const rows = [
  {
    name: 'api-gateway',
    tags: [
      'production',
      'critical',
      'go',
      'team-core',
      'eu',
    ],
  },
  {
    name: 'billing',
    tags: ['production', 'node'],
  },
  {
    name: 'emails',
    tags: ['staging', 'node', 'team-growth', 'eu'],
  },
]
</script>

<template>
  <table class="w-full max-w-lg text-start text-sm">
    <tbody>
      <tr v-for="row in rows" :key="row.name" class="border-b border-outline-variant last:border-0">
        <th scope="row" class="py-2.5 pe-6 text-start font-medium">
          {{ row.name }}
        </th>
        <td class="py-2.5">
          <MTagGroup :tags="row.tags" :max="2" :aria-label="`Tags of ${row.name}`" />
        </td>
      </tr>
    </tbody>
  </table>
</template>
