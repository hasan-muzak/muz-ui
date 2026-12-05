<script setup lang="ts">
const cards: { title: string, rows: [string, number][] }[] = [
  {
    title: 'Top pages',
    rows: [
      ['/', 114],
      ['/pricing', 62],
      ['/docs/getting-started', 41],
      ['/blog', 12],
    ],
  },
  {
    title: 'Top countries',
    rows: [
      ['Türkiye', 196],
      ['Germany', 138],
      ['United States', 26],
    ],
  },
]
</script>

<template>
  <MCardGroup class="w-full max-w-3xl" title-variant="label" :min-width="260">
    <MCard v-for="card in cards" :key="card.title" :title="card.title">
      <ul role="list" class="grid grid-cols-[minmax(0,1fr)_40%_auto] items-center gap-x-3 gap-y-2">
        <li v-for="[name, value] in card.rows" :key="name" class="contents">
          <span :id="`${card.title}-${name}`" class="truncate">{{ name }}</span>
          <MProgressBar :value="value" :max="card.rows[0]![1]" size="md" :aria-labelledby="`${card.title}-${name}`" />
          <span class="text-end tabular-nums">{{ value }}</span>
        </li>
      </ul>
    </MCard>
  </MCardGroup>
</template>
