<script setup lang="ts">
const metrics = [
  {
    title: 'Requests',
    value: '1.01k',
    change: 12.4,
    good: true,
    points: [
      4,
      6,
      5,
      9,
      8,
      14,
      11,
      16,
      13,
      20,
      18,
      24,
    ],
  },
  {
    title: 'Cache hit rate',
    value: '71.2%',
    change: -15.8,
    good: false,
    points: [
      24,
      20,
      22,
      18,
      21,
      12,
      16,
      10,
      14,
      9,
      11,
      8,
    ],
  },
  {
    title: 'Response time',
    value: '654 ms',
    change: -8.1,
    good: true,
    points: [
      18,
      16,
      19,
      15,
      17,
      12,
      14,
      12,
      13,
      9,
      10,
      7,
    ],
  },
  {
    title: 'Errors',
    value: '0.02%',
    change: 53.5,
    good: false,
    points: [2, 2, 3, 2, 2, 12, 4, 3, 2, 18, 6, 4],
  },
]
const line = (points: number[]) => points.map((point, index) => `${index ? 'L' : 'M'}${index / (points.length - 1) * 100} ${29 - point}`).join('')
</script>

<template>
  <div class="grid w-full gap-3">
    <MCardGroup title-variant="label" :columns="4" :min-width="170">
      <MCard v-for="metric in metrics" :key="metric.title" :title="metric.title" media-placement="bottom">
        <div class="flex items-baseline gap-2">
          <span class="text-xl/6 font-semibold tabular-nums">{{ metric.value }}</span>
          <span class="flex items-center gap-0.5 text-[0.6875rem] tabular-nums [--mz-icon-size:0.75rem]" :class="metric.good ? 'text-success' : 'text-error'">
            <MIcon :name="metric.change > 0 ? 'north_east' : 'south_east'" />{{ Math.abs(metric.change) }}%
          </span>
        </div>
        <template #actions>
          <MButton icon="more_horiz" variant="text" color="secondary" :aria-label="`More about ${metric.title}`" />
        </template>
        <template #media>
          <svg viewBox="0 0 100 30" preserveAspectRatio="none" class="block h-12 w-full text-primary" aria-hidden="true">
            <path :d="`${line(metric.points)}V30H0Z`" fill="currentColor" opacity="0.1" />
            <path :d="line(metric.points)" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
          </svg>
        </template>
      </MCard>
    </MCardGroup>
  </div>
</template>
