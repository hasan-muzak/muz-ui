<script setup lang="ts">
import type { LogSeverity } from '@badelellc/ui'
import type { DemoLog } from './logs'
import { severityRank } from '@badelellc/ui'
import { onMounted, ref, watch } from 'vue'
import { makeLogs } from './logs'

// Stands in for an API: 6,000 entries it searches and filters itself, a page at a time, slowly.
const everything = makeLogs(6_000)
const PAGE = 150
const failNext = ref(false)
async function fetchLogs(query: { before?: number, after?: number, search: string, minSeverity: LogSeverity }): Promise<{ entries: DemoLog[], total: number, hasOlder: boolean, hasNewer: boolean }> {
  await new Promise(done => setTimeout(done, 700))
  if (failNext.value) {
    failNext.value = false
    throw new Error('Gateway timeout')
  }
  const words = query.search.toLowerCase()
  const found = everything.filter(log => severityRank(log.severity) >= severityRank(query.minSeverity) && log.message.toLowerCase().includes(words))
  let end = found.length
  let start = Math.max(0, end - PAGE)
  if (query.before !== undefined) {
    end = found.findIndex(log => log.id === query.before)
    start = Math.max(0, end - PAGE)
  }
  else if (query.after !== undefined) {
    start = found.findIndex(log => log.id === query.after) + 1
    end = Math.min(found.length, start + PAGE)
  }
  return {
    entries: found.slice(start, end),
    total: found.length,
    hasOlder: start > 0,
    hasNewer: end < found.length,
  }
}

const entries = ref<DemoLog[]>([])
const hasOlder = ref(false)
const total = ref<number>()
const loading = ref(false)
const search = ref('')
const minSeverity = ref<LogSeverity>('default')

/** The newest page for what is searched: the first load, and again for every new search. */
async function load(): Promise<void> {
  loading.value = true
  try {
    const page = await fetchLogs({ search: search.value, minSeverity: minSeverity.value })
    entries.value = page.entries
    hasOlder.value = page.hasOlder
    total.value = page.total
  }
  finally {
    loading.value = false
  }
}
/** Given to the viewer: it waits for the promise, and offers to try again when it fails. */
async function loadOlder(): Promise<void> {
  const page = await fetchLogs({ before: entries.value[0]?.id, search: search.value, minSeverity: minSeverity.value })
  entries.value = [
    ...page.entries,
    ...entries.value,
  ]
  hasOlder.value = page.hasOlder
}
onMounted(load)
watch([search, minSeverity], load)
</script>

<template>
  <MCard flush class="w-full">
    <MLogViewer
      v-model:search="search"
      v-model:min-severity="minSeverity"
      server
      searchable
      :entries="entries"
      :loading="loading"
      :has-older="hasOlder"
      :total="total"
      title="From a server"
      :height="420"
      @load-older="loadOlder"
    >
      <template #start>
        <span>Start of the time range.</span>
        <MButton variant="text" size="sm">
          Look further back
        </MButton>
      </template>
      <template #footer>
        <MSwitch v-model="failNext" size="sm" label="Fail the next request" />
        <span class="ms-auto">Scroll up to load older entries, {{ entries.length.toLocaleString('en') }} loaded</span>
      </template>
    </MLogViewer>
  </MCard>
</template>
