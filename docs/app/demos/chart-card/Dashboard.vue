<script setup lang="ts">
/** A day by the hour, the same on the server and in the browser. */
const hours = Array.from({ length: 24 }, (_, hour) => {
  const noise = (seed: number) => Math.abs(Math.sin((hour + 1) * seed) * 43758.5453) % 1
  const busy = hour === 7 || hour === 11
    ? 4
    : 1
  const ok = Math.round(noise(3.1) * 18 * busy)
  const redirect = Math.round(noise(7.7) * 10 * busy)
  const missing = Math.round(noise(5.3) ** 2 * 16 * busy)
  const requests = ok + redirect + missing
  return {
    time: Date.UTC(2026, 11, 4, hour),
    requests,
    bytes: requests * (8_000 + noise(9.9) * 12_000),
    ok,
    redirect,
    missing,
    hit: Math.round(requests * 0.7),
    miss: requests - Math.round(requests * 0.7),
  }
})

const UNITS = ['B', 'kB', 'MB', 'GB', 'TB']
function bytes(value: number): string {
  const power = value > 0
    ? Math.min(UNITS.length - 1, Math.floor(Math.log10(value) / 3))
    : 0
  return `${new Intl.NumberFormat('en', { maximumFractionDigits: 2 }).format(value / 1000 ** power)} ${UNITS[power]}`
}
</script>

<template>
  <MCardGroup :columns="{ base: 1, lg: 2 }" class="w-full">
    <MChartCard title="Requests over time" :data="hours" x="time" x-type="time" :series="[{ key: 'requests', name: 'Requests' }]" :height="240" />
    <MChartCard title="Data transfer" :data="hours" x="time" x-type="time" :series="[{ key: 'bytes', name: 'Data transfer' }]" :format="bytes" :height="240" />
    <MChartCard
      title="Requests by status code"
      chart="bar"
      stacked
      :data="hours"
      x="time"
      x-type="time"
      :series="[{ key: 'ok', name: '2xx' }, { key: 'redirect', name: '3xx' }, { key: 'missing', name: '4xx' }]"
      :height="240"
    />
    <MChartCard
      title="Requests by cache status"
      chart="bar"
      stacked
      :data="hours"
      x="time"
      x-type="time"
      :series="[{ key: 'hit', name: 'Hit' }, { key: 'miss', name: 'Miss' }]"
      :height="240"
    />
  </MCardGroup>
</template>
