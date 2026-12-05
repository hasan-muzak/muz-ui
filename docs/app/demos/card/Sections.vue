<script setup lang="ts">
const totals = [
  ['Queries', '940'],
  ['Per second', '0.01'],
  ['Answered in', '3.3 ms'],
  ['Not found', '26'],
] as const
const types = [
  ['A', 49],
  ['AAAA', 22],
  ['MX', 9],
] as const
</script>

<template>
  <MCard class="w-full max-w-2xl" title="Queries" size="lg">
    <template #actions>
      <MButton variant="outlined" icon="calendar_today">
        Last 24 hours
      </MButton>
    </template>
    <MCardSection title="Overview">
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div v-for="[name, value] in totals" :key="name">
          <div class="text-xs text-on-surface-variant">
            {{ name }}
          </div>
          <div class="text-lg/7 font-semibold tabular-nums">
            {{ value }}
          </div>
        </div>
      </div>
    </MCardSection>
    <MCardSection title="By type" description="Of all queries that were answered.">
      <template #actions>
        <MButton variant="text">
          Download
        </MButton>
      </template>
      <MProgressBar v-for="[name, value] in types" :key="name" class="not-first:mt-3" size="md" :label="name" show-value :value="value" />
    </MCardSection>
    <template #footer>
      <span class="text-xs text-on-surface-variant">Updated a minute ago</span>
    </template>
  </MCard>
</template>
