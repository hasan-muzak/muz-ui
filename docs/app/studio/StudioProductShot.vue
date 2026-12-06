<script setup lang="ts">
/**
 * The hero's screenshot: the runs page of the Acme Flow dashboard, made of the library's own
 * components. It is a picture, so it is inert: nothing in it takes focus or is read out, and its
 * label says what it shows. Narrow by container query, so it fits a phone without a breakpoint.
 */
const minutes = Array.from({ length: 36 }, (_, minute) => ({
  time: new Date(Date.UTC(2026, 11, 6, 13, minute)).toISOString(),
  finished: Math.round(1180 + 260 * Math.sin(minute / 4.2) + (minute * 37) % 90),
  retried: Math.round(42 + 18 * Math.sin(minute / 2.5 + 1) + (minute * 13) % 11),
}))

const STATUS = {
  Completed: 'success',
  Retrying: 'warning',
  Sleeping: 'info',
  Failed: 'error',
} as const

const runs = [
  {
    id: 'run_8f2k1',
    fn: 'billing/charge-invoice',
    status: 'Completed',
    steps: '4 / 4',
    duration: '1.2 s',
    started: '13:35:58',
  },
  {
    id: 'run_8f2jz',
    fn: 'onboarding/welcome',
    status: 'Sleeping',
    steps: '2 / 5',
    duration: '1 d',
    started: '13:35:51',
  },
  {
    id: 'run_8f2jx',
    fn: 'agents/research',
    status: 'Retrying',
    steps: '7 / 12',
    duration: '48 s',
    started: '13:35:40',
  },
  {
    id: 'run_8f2jv',
    fn: 'imports/csv-rows',
    status: 'Completed',
    steps: '218 / 218',
    duration: '9.4 s',
    started: '13:35:22',
  },
  {
    id: 'run_8f2jt',
    fn: 'billing/charge-invoice',
    status: 'Failed',
    steps: '3 / 4',
    duration: '2.1 s',
    started: '13:35:09',
  },
]
const columns = [
  { key: 'id', label: 'Run' },
  { key: 'fn', label: 'Function' },
  { key: 'status', label: 'Status' },
  { key: 'steps', label: 'Steps', align: 'end' as const },
  { key: 'duration', label: 'Duration', align: 'end' as const },
  { key: 'started', label: 'Started', align: 'end' as const },
]
const NAV = [
  ['list_alt', 'Runs'],
  ['function', 'Functions'],
  ['schedule', 'Schedules'],
  ['bolt', 'Events'],
  ['notifications', 'Alerts'],
  ['settings', 'Settings'],
] as const
</script>

<template>
  <div role="img" aria-label="The runs page of the Acme Flow dashboard: a chart of finished and retried runs per minute, and the latest runs with their status." class="@container w-full bg-surface text-start text-xs text-on-surface">
    <div inert class="flex flex-col">
      <div class="flex h-9 items-center gap-1.5 border-b border-outline-variant px-3">
        <span v-for="i in 3" :key="i" class="size-2.5 rounded-full bg-surface-container-highest" />
        <span class="mx-auto h-5 w-56 max-w-[50%] truncate rounded-sm bg-surface-container px-2 text-center text-[0.6875rem]/5 text-on-surface-variant">app.acme.dev/runs</span>
      </div>
      <div class="flex min-h-0">
        <nav class="hidden w-44 shrink-0 flex-col gap-0.5 border-e border-outline-variant p-2 @3xl:flex">
          <span class="mb-2 flex items-center gap-2 px-2 py-1 font-medium">
            <MIcon name="all_inclusive" class="text-tone" />Acme Flow
          </span>
          <span
            v-for="([icon, label], i) in NAV"
            :key="label"
            class="flex items-center gap-2 rounded-sm px-2 py-1.5"
            :class="i === 0 ? 'bg-row-selected font-medium' : 'text-on-surface-variant'"
          >
            <MIcon :name="icon" />{{ label }}
          </span>
        </nav>
        <div class="flex min-w-0 grow flex-col gap-3 p-3 @lg:gap-4 @lg:p-4">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-sm font-medium">Runs</span>
            <MBadge variant="outlined" color="success" dot label="Live" />
            <span class="grow" />
            <MButton size="sm" variant="outlined" icon="filter_list" class="hidden @lg:inline-flex">
              Last 30 minutes
            </MButton>
            <MButton size="sm" icon="replay">
              Replay failed
            </MButton>
          </div>
          <div class="grid grid-cols-2 gap-2 @2xl:grid-cols-4 @lg:gap-3">
            <div v-for="[label, value, note] in [['Runs today', '182,340', '+12% on Friday'], ['Finished', '99.98%', '37 failed'], ['p95 step', '212 ms', 'of 3.1M steps'], ['Sleeping', '8,214', 'wake within 24 h']]" :key="label" class="flex flex-col gap-0.5 rounded-md border border-outline-variant p-2.5">
              <span class="text-[0.6875rem] text-on-surface-variant">{{ label }}</span>
              <span class="text-base font-medium tracking-tight">{{ value }}</span>
              <span class="text-[0.6875rem] text-on-surface-variant">{{ note }}</span>
            </div>
          </div>
          <div class="rounded-md border border-outline-variant p-2.5">
            <MAreaChart
              label="Runs per minute"
              :data="minutes"
              x="time"
              :series="[{ key: 'finished', name: 'Finished' }, { key: 'retried', name: 'Retried', color: 'warning' }]"
              :height="112"
              stacked
            />
          </div>
          <div class="overflow-clip rounded-md border border-outline-variant">
            <MTable :rows="runs" :columns="columns" row-key="id" size="sm" label="Latest runs" :stack="false">
              <template #cell-id="{ value }">
                <span class="font-mono text-on-surface-variant">{{ value }}</span>
              </template>
              <template #cell-fn="{ value }">
                <span class="font-mono">{{ value }}</span>
              </template>
              <template #cell-status="{ value }">
                <MBadge variant="outlined" dot :color="STATUS[value as keyof typeof STATUS]" :label="value" />
              </template>
            </MTable>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
