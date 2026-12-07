<script setup lang="ts">
import type { CommandGroup, CommandItem } from '@badelellc/ui'
import { useEventListener, useLocalStorage } from '@vueuse/core'

/**
 * Search over every page of the docs: ⌘K or Ctrl+K anywhere, `/` outside a field. Before
 * anything is typed it shows the pages read last, kept in this browser.
 */
const open = ref(false)
const route = useRoute()

const pages = [
  ...GUIDE_SECTIONS,
  ...PAGE_GROUPS,
].flatMap(group => group.pages.map(page => ({
  ...page,
  group: group.title,
})))
const byPath = new Map(pages.map(page => [page.to, page]))

function item(page: (typeof pages)[number]): CommandItem {
  return {
    label: page.title,
    description: page.description,
    icon: page.icon,
    to: page.to,
    badge: page.badge,
    keywords: [
      page.group,
      page.to.split('/').at(-1)!,
    ],
  }
}

// Read after mounting, so the server and the first render agree.
const recent = useLocalStorage<string[]>('muz-docs:recent', [], { initOnMounted: true })
function remember(path: string): void {
  const to = path.replace(/\/$/, '') || '/'
  if (byPath.has(to)) {
    recent.value = [
      to,
      ...recent.value.filter(entry => entry !== to),
    ].slice(0, 5)
  }
}
// After the stored list is read on mounting, which this hook follows.
onMounted(() => remember(route.path))
watch(() => route.path, remember)

const recentItems = computed<CommandItem[]>(() => recent.value
  .map(path => byPath.get(path))
  .filter(page => page !== undefined)
  .map(page => ({
    ...item(page),
    icon: 'history',
  })))

const groups = computed<CommandGroup[]>(() => [
  {
    label: 'Recent',
    icon: 'history',
    idle: true,
    items: recentItems.value,
  },
  ...GUIDE_SECTIONS.map(group => ({
    label: group.title,
    value: group.title,
    icon: 'menu_book',
    items: pages.filter(page => page.group === group.title).map(item),
  })),
  ...PAGE_GROUPS.map(group => ({
    label: group.title,
    value: group.title,
    icon: group.icon,
    items: pages.filter(page => page.group === group.title).map(item),
  })),
])

/** `/` opens it too, unless it is typed into something. */
onMounted(() => {
  useEventListener('keydown', (event: KeyboardEvent) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey || open.value)
      return
    const target = event.target as HTMLElement | null
    if (target?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'))
      return
    event.preventDefault()
    open.value = true
  })
})
</script>

<template>
  <MCommandCenter
    v-model:open="open"
    :groups="groups"
    filters="chips"
    placeholder="Search the docs"
    label="Search the documentation"
    empty-description="Try a component name, such as table, or a guide, such as dark mode."
  >
    <template #trigger>
      <button
        type="button"
        class="flex h-9 w-full min-w-0 items-center gap-2 rounded-lg border border-outline-variant bg-surface-container-low ps-2.5 pe-1.5 text-body-md text-on-surface-variant outline-primary hover:border-outline hover:bg-surface-container focus-visible:outline-2"
        aria-label="Search the documentation"
        aria-keyshortcuts="Meta+K Control+K /"
      >
        <MIcon name="search" :size="20" />
        <span class="mr-auto truncate">Search…</span>
        <MKbd keys="mod+k" size="sm" class="hidden sm:inline-flex" />
      </button>
    </template>
  </MCommandCenter>
</template>
