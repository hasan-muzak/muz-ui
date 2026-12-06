<script setup lang="ts">
/**
 * The pictures of the page's features, made of the theme's tokens so they follow the page:
 * a share of a market, a table of values, bids through a day, a report, a rewritten listing
 * and a table of cohorts.
 */
defineProps<{ index: number }>()

const terms = [
  { term: 'mineral sunscreen', value: '$4.10', share: 92 },
  { term: 'spf 50 face', value: '$3.45', share: 74 },
  { term: 'reef safe sunscreen', value: '$2.80', share: 58 },
  { term: 'kids sun lotion', value: '$1.15', share: 27 },
  { term: 'tanning oil', value: '$0.20', share: 6 },
]
const hours = [
  3,
  2,
  2,
  1,
  1,
  2,
  4,
  6,
  8,
  9,
  7,
  6,
  7,
  8,
  9,
  10,
  9,
  8,
  10,
  11,
  9,
  7,
  5,
  4,
]
const report = [
  { label: 'Revenue from ads', value: '$418,200', change: '+16%' },
  { label: 'Cost of a new customer', value: '$21.40', change: '-9%' },
  { label: 'Share of category', value: '21%', change: '+4 pts' },
  { label: 'Out-of-stock days', value: '0', change: '-6' },
]
const cohorts = [
  [15, 30, 39, 45, 49],
  [15, 31, 40, 46],
  [16, 32, 41],
  [17, 35],
  [17],
]
const months = ['Feb', 'Mar', 'Apr', 'May', 'Jun']
const SHADES = [
  'bg-tone/15',
  'bg-tone/30',
  'bg-tone/45',
  'bg-tone/65',
  'bg-tone/85',
]
</script>

<template>
  <div class="flex size-full min-h-64 items-center justify-center p-6 text-on-surface @container">
    <!-- A share of a market, this year against last. -->
    <div v-if="index === 0" class="grid w-full max-w-md grid-cols-[minmax(0,1fr)_auto] items-end gap-x-5">
      <p class="col-span-2 mb-3 text-xs text-on-surface-variant">
        Share of the sunscreen market
      </p>
      <div class="flex h-56 flex-col">
        <div class="grow bg-surface-container" />
        <div class="h-[21%] border-t-2 border-tone bg-tertiary-container" />
      </div>
      <div class="flex h-56 flex-col justify-between py-4">
        <div>
          <p class="text-xs text-on-surface-variant">
            other brands
          </p>
          <p class="font-(family-name:--mz-font-display) text-3xl">
            79%<span class="ms-1 text-sm text-on-surface-variant">-4%</span>
          </p>
        </div>
        <div>
          <p class="text-xs text-on-surface-variant">
            Acme
          </p>
          <p class="font-(family-name:--mz-font-display) text-3xl text-tone">
            21%<span class="ms-1 text-sm">+16%</span>
          </p>
        </div>
      </div>
      <p class="col-span-2 mt-2 flex justify-between pe-28 text-xs text-on-surface-variant">
        <span>Jan</span><span>Dec</span>
      </p>
    </div>

    <!-- What a click is worth, term by term. -->
    <table v-else-if="index === 1" class="w-full max-w-md text-sm">
      <caption class="mb-3 text-start text-xs text-on-surface-variant">
        Value of a click, by search term
      </caption>
      <tbody>
        <tr v-for="row in terms" :key="row.term" class="border-t border-outline-variant">
          <th scope="row" class="py-3 pe-4 text-start font-normal">
            {{ row.term }}
          </th>
          <td class="w-2/5 py-3">
            <span class="block h-2 bg-tertiary-container" :style="{ width: `${row.share}%` }" />
          </td>
          <td class="py-3 ps-4 text-end font-(family-name:--mz-font-display) text-lg tabular-nums">
            {{ row.value }}
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Bids through a day, one column an hour. -->
    <div v-else-if="index === 2" class="w-full max-w-md">
      <p class="mb-4 text-xs text-on-surface-variant">
        Bids set today, by hour
      </p>
      <div class="flex h-44 items-end gap-1">
        <div v-for="(height, hour) in hours" :key="hour" class="flex grow flex-col-reverse gap-1">
          <span v-for="dot in height" :key="dot" class="aspect-square w-full rotate-45 scale-75" :class="dot === height ? 'bg-on-surface' : 'bg-tone'" :style="{ opacity: dot === height ? 1 : 0.25 + dot / 16 }" />
        </div>
      </div>
      <p class="mt-3 flex justify-between border-t border-outline-variant pt-2 text-xs text-on-surface-variant">
        <span>00:00</span><span>12:00</span><span>23:00</span>
      </p>
    </div>

    <!-- A report whose numbers have their change beside them. -->
    <dl v-else-if="index === 3" class="w-full max-w-md">
      <div v-for="row in report" :key="row.label" class="flex items-baseline justify-between gap-4 border-t border-outline-variant py-3.5 first:border-t-0">
        <dt class="text-sm text-on-surface-variant">
          {{ row.label }}
        </dt>
        <dd class="font-(family-name:--mz-font-display) text-2xl tabular-nums">
          {{ row.value }}<span class="ms-2 text-sm text-tone">{{ row.change }}</span>
        </dd>
      </div>
    </dl>

    <!-- A listing's title before and after, and what it did. -->
    <div v-else-if="index === 4" class="flex w-full max-w-sm flex-col gap-3 text-sm">
      <p class="text-xs text-on-surface-variant">
        title
      </p>
      <p class="text-on-surface-variant line-through">
        Beef Chew Sticks 30ct
      </p>
      <p>
        Slow-Roasted Beef Chew Sticks, All Sizes · 30 Count
      </p>
      <p class="flex items-baseline gap-3 border-t border-outline-variant pt-3">
        <span class="text-xs text-on-surface-variant">conversion</span>
        <span class="tabular-nums text-on-surface-variant">9.2%</span>
        <span aria-hidden="true" class="text-tone">→</span>
        <span class="font-(family-name:--mz-font-display) text-3xl tabular-nums text-tone">12.4%</span>
      </p>
    </div>

    <!-- Customers who bought again, by the month of their first order. -->
    <table v-else class="text-xs tabular-nums">
      <caption class="mb-3 text-start text-on-surface-variant">
        Customers who bought again
      </caption>
      <tbody>
        <tr v-for="(row, at) in cohorts" :key="at">
          <th scope="row" class="pe-3 text-start font-normal text-on-surface-variant">
            {{ months[at] }}
          </th>
          <td v-for="cell in 5" :key="cell" class="p-0.5">
            <span class="flex h-6 w-10 items-center justify-center" :class="row[cell - 1] ? SHADES[cell - 1] : 'border border-outline-variant'">{{ row[cell - 1] ? `${row[cell - 1]}%` : '' }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
