<script setup lang="ts">
const sites = ['acme.dev', 'docs.acme.dev', 'shop.acme.dev'].map((name, site) => ({
  name,
  data: Array.from({ length: 24 }, (_, index) => ({
    index: `${index}:00`,
    visits: Math.round(60 + 30 * Math.sin(index / (2 + site)) + index * (site - 0.6) + index * 41 % 17),
  })),
}))
</script>

<template>
  <table class="w-full max-w-md text-xs/4">
    <tbody>
      <tr v-for="site in sites" :key="site.name" class="not-first:border-t not-first:border-outline-variant">
        <td class="py-2">
          {{ site.name }}
        </td>
        <td class="w-40 py-2">
          <MLineChart sparkline :data="site.data" x="index" series="visits" :height="28" :label="`Visits of ${site.name}`" />
        </td>
        <td class="w-16 py-2 text-end tabular-nums">
          {{ site.data.at(-1)?.visits }}
        </td>
      </tr>
    </tbody>
  </table>
</template>
