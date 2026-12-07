<script setup lang="ts">
import type { ButtonSlots } from '../button/button'
import type { SelectSlots } from '../select/select'
import type { PaginationProps } from './pagination'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { pageCount, pageItems } from '../../utils/pagination'
import { baseTheme } from '../../utils/themes'
import { forwardUi, mergeUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import MSelect from '../select/Select.vue'
import { paginationMaterial } from './pagination.material'
import { paginationNormal } from './pagination.normal'

const _props = withDefaults(defineProps<PaginationProps>(), {
  siblings: 1,
  numbers: true,
  info: true,
  label: 'Pagination',
  pageSizeLabel: 'Rows per page',
  pageLabel: 'Page',
  previousLabel: 'Previous page',
  nextLabel: 'Next page',
  firstLabel: 'First page',
  lastLabel: 'Last page',
  color: 'primary',
  size: 'md',
  disableAnimation: undefined,
})
defineSlots<{
  /** At the start, such as what was selected. */
  default?: () => unknown
  /** Replaces `info`. */
  info?: (props: { from: number, to: number, total: number, page: number, pages: number }) => unknown
}>()
// The page that is shown, from 1.
const page = defineModel<number>('page', { default: 1 })
// How many things are on a page.
const pageSize = defineModel<number>('pageSize', { default: 10 })

const props = useDefaults(_props, 'MPagination')
const { motionAttr } = useMotionSetting(props)
const context = useMuzContext()
const recipe = useThemeRecipe({ material: paginationMaterial, normal: paginationNormal })
const ui = computed(() => recipe.value({ size: props.size }))
const part = (name: keyof NonNullable<PaginationProps['ui']>): string | undefined => props.ui?.[name]
/*
 * The parts of the select and the buttons. Their roots are this one's `select`, `page` and `arrow`,
 * given as their class. The select's own look comes first, so the user's wins a conflict.
 */
const selectUi = computed(() => mergeUi<SelectSlots>(
  { root: 'gap-2', label: 'w-auto whitespace-nowrap', container: 'w-auto min-w-16' },
  {
    ...forwardUi<SelectSlots>(props.ui, 'select'),
    root: undefined,
  },
))
const pageUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'page'),
  root: undefined,
}))
const arrowUi = computed(() => mergeUi<ButtonSlots>({ icon: 'rtl:-scale-x-100' }, {
  ...forwardUi<ButtonSlots>(props.ui, 'arrow'),
  root: undefined,
}))

const pages = computed(() => pageCount(props.total, pageSize.value))
const current = computed(() => Math.min(Math.max(1, Math.round(page.value)), pages.value))
const items = computed(() => pageItems(current.value, pages.value, props.siblings))
const range = computed(() => {
  const total = Math.max(0, props.total ?? 0)
  const from = Math.min(total, (current.value - 1) * pageSize.value + 1)
  return {
    from,
    to: Math.min(total, current.value * pageSize.value),
    total,
  }
})
const infoText = computed(() => {
  const write = new Intl.NumberFormat(context.locale.value).format
  const { from, to, total } = range.value
  const written = {
    from: write(from),
    to: write(to),
    total: write(total),
  }
  if (props.infoText)
    return props.infoText(written)
  return total
    ? `${written.from}-${written.to} of ${written.total}`
    : `0 of 0`
})
const sizeOptions = computed(() => [
  ...new Set([
    ...(props.pageSizes ?? []),
    pageSize.value,
  ]),
].sort((a, b) => a - b))

/** The current page is a box in Normal, as on Cloudflare, and tonal in Material. */
const currentVariant = computed(() => baseTheme(context.theme.value) === 'normal'
  ? 'outlined'
  : 'tonal')
const buttonSize = computed(() => props.size)

function go(to: number): void {
  const next = Math.min(Math.max(1, to), pages.value)
  if (next !== page.value)
    page.value = next
}
function changeSize(size: unknown): void {
  const value = Number(size)
  if (!Number.isFinite(value) || value <= 0 || value === pageSize.value)
    return
  // The first thing on the page stays on it.
  const first = (current.value - 1) * pageSize.value
  pageSize.value = value
  page.value = Math.floor(first / value) + 1
}
</script>

<template>
  <nav :aria-label="props.label" :class="ui.root({ class: [part('root'), props.class] })" :data-mz-motion="motionAttr">
    <slot />
    <div v-if="props.pageSizes?.length" :class="ui.sizes({ class: part('sizes') })">
      <MSelect
        :model-value="pageSize"
        :label="props.pageSizeLabel"
        label-placement="start"
        :size="props.size"
        :options="sizeOptions"
        :disabled="props.disabled"
        :disable-animation="props.disableAnimation"
        :class="ui.select({ class: part('select') })"
        :ui="selectUi"
        @update:model-value="changeSize"
      />
    </div>
    <!-- Together, so that what wraps goes to the end as one. -->
    <div :class="ui.end({ class: part('end') })">
      <span v-if="props.info || $slots.info" :class="ui.info({ class: part('info') })" aria-live="polite">
        <slot name="info" v-bind="{ ...range, page: current, pages }">{{ infoText }}</slot>
      </span>
      <ul role="list" :class="ui.list({ class: part('list') })">
        <li v-if="props.edges" :class="ui.item({ class: part('item') })">
          <MButton :ui="arrowUi" variant="text" icon="first_page" :size="buttonSize" :radius="props.radius" :aria-label="props.firstLabel" :disabled="props.disabled || current <= 1" :disable-animation="props.disableAnimation" :class="ui.arrow({ class: part('arrow') })" @click="go(1)" />
        </li>
        <li :class="ui.item({ class: part('item') })">
          <MButton :ui="arrowUi" variant="text" icon="chevron_left" :size="buttonSize" :radius="props.radius" :aria-label="props.previousLabel" :disabled="props.disabled || current <= 1" :disable-animation="props.disableAnimation" :class="ui.arrow({ class: part('arrow') })" @click="go(current - 1)" />
        </li>
        <template v-if="props.numbers">
          <li v-for="item in items" :key="item" :class="ui.item({ class: part('item') })">
            <span v-if="typeof item === 'string'" aria-hidden="true" :class="ui.gap({ class: part('gap') })">…</span>
            <MButton
              v-else
              :variant="item === current ? currentVariant : 'text'"
              :color="props.color"
              :size="buttonSize"
              :radius="props.radius"
              :aria-label="`${props.pageLabel} ${item}`"
              :aria-current="item === current ? 'page' : undefined"
              :disabled="props.disabled"
              :disable-animation="props.disableAnimation"
              :class="ui.page({ current: item === current, class: part('page') })"
              :ui="pageUi"
              @click="go(item)"
            >
              {{ item }}
            </MButton>
          </li>
        </template>
        <li :class="ui.item({ class: part('item') })">
          <MButton :ui="arrowUi" variant="text" icon="chevron_right" :size="buttonSize" :radius="props.radius" :aria-label="props.nextLabel" :disabled="props.disabled || current >= pages" :disable-animation="props.disableAnimation" :class="ui.arrow({ class: part('arrow') })" @click="go(current + 1)" />
        </li>
        <li v-if="props.edges" :class="ui.item({ class: part('item') })">
          <MButton :ui="arrowUi" variant="text" icon="last_page" :size="buttonSize" :radius="props.radius" :aria-label="props.lastLabel" :disabled="props.disabled || current >= pages" :disable-animation="props.disableAnimation" :class="ui.arrow({ class: part('arrow') })" @click="go(pages)" />
        </li>
      </ul>
    </div>
  </nav>
</template>
