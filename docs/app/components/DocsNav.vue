<script setup lang="ts">
import type { NavItem } from '~/utils/nav'

/**
 * Every page, in the sidebar and the menu drawer: the guides in order, then the components in
 * groups that fold. The group of the page is open, and what the reader opened stays open. The
 * field at the top narrows the list to the pages whose name or description has the words.
 */
const route = useRoute()
const current = computed(() => route.path.replace(/\/$/, '') || '/')
const groupOf = (path: string) => PAGE_GROUPS.find(({ pages }) => pages.some(({ to }) => to === path))?.title

const opened = ref<string[]>([groupOf(current.value) ?? []].flat())
watch(current, (path) => {
  const group = groupOf(path)
  if (group && !opened.value.includes(group))
    opened.value = [...opened.value, group]
})

const filter = ref('')
const words = computed(() => filter.value.toLowerCase().split(/\s+/).filter(Boolean))
function matches(page: NavItem): boolean {
  return words.value.every(word =>
    `${page.title} ${page.description} ${page.to}`.toLowerCase().includes(word))
}

const BADGE = 'rounded-pill bg-tertiary-container px-1.5 py-px text-label-sm text-on-tertiary-container'
function row(page: NavItem) {
  return {
    title: page.title,
    to: page.to,
    trailing: page.badge,
    ui: page.badge
      ? { trailing: BADGE }
      : undefined,
  }
}

const sections = computed(() => GUIDE_SECTIONS
  .map(({ title, pages }) => ({
    title,
    items: pages.filter(matches).map(page => ({
      ...row(page),
      icon: page.icon,
    })),
  }))
  .filter(section => section.items.length))

const groups = computed(() => PAGE_GROUPS
  .map(({ title, icon, pages }) => ({
    title,
    icon,
    value: title,
    items: pages.filter(matches).map(row),
  }))
  .filter(group => group.items.length))

/** While filtering, every group with a match is open; the reader's choice comes back after. */
const shownOpen = computed({
  get: () => words.value.length
    ? groups.value.map(group => group.title)
    : opened.value,
  set: (value: string[]) => {
    if (!words.value.length)
      opened.value = value
  },
})

const empty = computed(() => !sections.value.length && !groups.value.length)

// The current page in view, on a long list. Only after mounting: it measures.
const root = useTemplateRef<HTMLElement>('root')
onMounted(() => {
  nextTick(() => root.value?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' }))
})
</script>

<template>
  <nav ref="root" aria-label="Documentation" class="flex flex-col pb-6">
    <div class="sticky top-0 z-10 bg-inherit px-2 pt-3 pb-2">
      <MTextField
        v-model="filter"
        type="search"
        size="sm"
        icon="filter_list"
        placeholder="Filter pages"
        aria-label="Filter pages"
      />
    </div>

    <template v-for="section in sections" :key="section.title">
      <p class="px-4 pt-4 pb-1 text-label-sm tracking-wide text-on-surface-variant uppercase">
        {{ section.title }}
      </p>
      <MList navigation color="secondary" size="sm" :items="section.items" />
    </template>

    <template v-if="groups.length">
      <p class="px-4 pt-5 pb-1 text-label-sm tracking-wide text-on-surface-variant uppercase">
        Components
      </p>
      <MList v-model:opened="shownOpen" guides navigation color="secondary" size="sm" :items="groups" />
    </template>

    <p v-if="empty" class="px-4 py-6 text-body-sm text-on-surface-variant">
      No page has “{{ filter }}”.
    </p>
  </nav>
</template>
