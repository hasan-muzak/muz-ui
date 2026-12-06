<script setup lang="ts">
import { workflowCode } from './content'
import StudioArt from './StudioArt.vue'

/**
 * The pictures of the feature blocks, made of library components as a real page would show its
 * product: in the bento a run that retried, a sleeping step and limits per customer; in the rows
 * the code of a workflow, the timeline of a run and the runs of a launch day.
 */
const props = defineProps<{ kind: 'bento' | 'rows', index: number }>()

const perCustomer = [
  { label: 'globex', value: 10 },
  { label: 'initech', value: 7 },
  { label: 'kestrel', value: 4 },
  { label: 'lumen', value: 2 },
]
const deliveries = [
  { key: 'evt_91c2 · inv_4410', result: 'ran' },
  { key: 'evt_91c2 · inv_4410', result: 'skipped' },
  { key: 'evt_91c2 · inv_4410', result: 'skipped' },
]
const nextRuns = ['Mon 09:00', 'Tue 09:00', 'Wed 09:00']
const launch = [
  12,
  14,
  13,
  18,
  41,
  96,
  188,
  242,
  231,
  204,
  176,
  158,
].map((runs, hour) => ({ hour: `${String(hour + 8).padStart(2, '0')}:00`, runs: runs * 1000 }))
</script>

<template>
  <template v-if="props.kind === 'bento'">
    <!-- A run whose card payment failed once and was retried. -->
    <div v-if="props.index === 0" class="px-6 pb-6">
      <div class="rounded-md border border-(--mz-frame-line) bg-surface p-4 text-xs shadow-elevation-1">
        <div class="mb-3 flex items-center gap-2">
          <span class="font-mono font-medium">billing/charge-invoice</span>
          <MBadge variant="outlined" color="success" dot label="Completed" />
          <span class="ml-auto text-on-surface-variant">1.9 s</span>
        </div>
        <MTimeline size="sm">
          <MTimelineItem icon="check" color="success" title="load-invoice" time="84 ms" />
          <MTimelineItem icon="close" color="error" title="charge-card, attempt 1" description="Card network timed out after 1,000 ms" time="1.0 s" />
          <MTimelineItem icon="replay" color="warning" title="charge-card, attempt 2" description="Retried after 400 ms backoff" time="612 ms" />
          <MTimelineItem icon="check" color="success" title="send-receipt" time="203 ms" />
        </MTimeline>
      </div>
    </div>
    <div v-else-if="props.index === 1" class="flex flex-col gap-2 px-6 pb-6 text-xs">
      <StudioArt kind="moon" class="mb-2" />
      <div class="flex items-center justify-between font-mono">
        <span>step.sleep("3d")</span>
        <span class="text-on-surface-variant">wakes Tue 09:00</span>
      </div>
      <MProgressBar :value="38" label="Time slept" />
    </div>
    <!-- The same event sent three times: one run, two skipped. -->
    <div v-else-if="props.index === 2" class="flex flex-col gap-2 px-6 pb-6 font-mono text-[0.6875rem]/4">
      <StudioArt kind="key" class="mb-2" />
      <div v-for="(row, at) in deliveries" :key="at" class="flex items-center justify-between gap-3 border-t border-current/15 pt-2" :class="at ? 'opacity-55' : ''">
        <span class="truncate">{{ row.key }}</span>
        <span class="shrink-0">{{ row.result }}</span>
      </div>
    </div>
    <div v-else-if="props.index === 3" class="px-6 pb-6">
      <MBarList :items="perCustomer" :format="{ maximumFractionDigits: 0 }" label="Runs at once, per customer" />
    </div>
    <!-- A schedule and the next times it runs. -->
    <div v-else-if="props.index === 4" class="flex flex-col gap-2 px-6 pb-6 text-xs">
      <StudioArt kind="clock" class="mb-2" />
      <div class="flex items-center justify-between gap-3">
        <span class="rounded-sm border border-(--mz-frame-line) bg-surface px-2 py-1 font-mono">0 9 * * 1-5</span>
        <span class="text-on-surface-variant">Europe/Istanbul</span>
      </div>
      <div v-for="next in nextRuns" :key="next" class="flex items-center gap-2 font-mono text-[0.6875rem]/4 text-on-surface-variant">
        <span class="size-1 rounded-full bg-tone" />
        {{ next }}
      </div>
    </div>
  </template>

  <template v-else>
    <!-- The product's own screens, on a field of dots as the page's other pictures are. -->
    <div class="relative flex size-full flex-col justify-center p-5 @xl:p-8">
      <div class="pattern-dots absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_35%,transparent_85%)]" aria-hidden="true" />
      <MCodeBlock v-if="props.index === 0" :code="workflowCode" lang="ts" filename="onboarding.ts" class="relative w-full shadow-elevation-1" />
      <div v-else-if="props.index === 1" class="relative rounded-lg border border-(--mz-frame-line) bg-surface p-5 text-xs shadow-elevation-1">
        <div class="mb-4 flex flex-wrap items-center gap-2">
          <span class="font-mono font-medium">onboarding</span>
          <span class="font-mono text-on-surface-variant">run_8f2jz</span>
          <MBadge variant="outlined" color="info" dot label="Sleeping" class="ml-auto" />
        </div>
        <MTimeline size="sm">
          <MTimelineItem icon="person_add" title="Event user.created" description="userId: usr_41c9" time="09:12:04" />
          <MTimelineItem icon="check" color="success" title="create-account" time="09:12:04" />
          <MTimelineItem icon="mail" color="success" title="send-welcome" description="Delivered to ada@example.com" time="09:12:05" />
          <MTimelineItem icon="bedtime" color="info" title="wait-a-day" description="Wakes Sun 09:12" time="09:12:05" />
        </MTimeline>
      </div>
      <div v-else class="relative rounded-lg border border-(--mz-frame-line) bg-surface p-5 shadow-elevation-1">
        <MBarChart label="Runs per hour on launch day" :data="launch" x="hour" :series="[{ key: 'runs', name: 'Runs', color: 1 }]" :height="208" :format="{ notation: 'compact' }" />
      </div>
    </div>
  </template>
</template>
