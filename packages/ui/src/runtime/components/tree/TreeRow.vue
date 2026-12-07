<script setup lang="ts">
import type { SpinnerSlots } from '../../internal/spinner'
import type { ButtonSlots } from '../button/button'
import type { ChoiceSlots } from '../choice/choice'
import type { HighlightSlots } from '../highlight/highlight'
import type { RippleSlots } from '../ripple/ripple'
import type { TreeRowData } from './context'
import type { TreeItem } from './tree'
import { TreeItem as RekaTreeItem } from 'reka-ui'
import { computed, inject, mergeProps } from 'vue'
import { useMotionSetting } from '../../composables/useMotionSetting'
import Spinner from '../../internal/Spinner.vue'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import MCheckbox from '../checkbox/Checkbox.vue'
import MHighlight from '../highlight/Highlight.vue'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { TREE } from './context'

/** One row of `MTree`, in the list or in the virtualizer. Not exported. */
const { row } = defineProps<{ row: TreeRowData }>()
defineSlots<{
  item?: (props: { item: TreeItem, level: number }) => unknown
  label?: (props: { item: TreeItem, level: number }) => unknown
  trailing?: (props: { item: TreeItem, level: number }) => unknown
  actions?: (props: { item: TreeItem, level: number }) => unknown
}>()

const tree = inject(TREE)!
const item = computed(() => row.value)
const settings = computed(() => tree.settings)
const ui = tree.ui
/** The tree's setting, which it takes from the provider. */
const { animationDisabled } = useMotionSetting(tree.settings)
const parts = computed(() => tree.parts(item.value))
const rippleUi = computed(() => forwardUi<RippleSlots>(parts.value, 'ripple'))
const spinnerUi = computed(() => forwardUi<SpinnerSlots>(parts.value, 'spinner'))
const highlightUi = computed(() => forwardUi<HighlightSlots>(parts.value, 'highlight'))
// `checkbox` and `retry` are already their class.
const checkboxUi = computed(() => ({
  ...forwardUi<ChoiceSlots>(parts.value, 'checkbox'),
  root: undefined,
}))
const retryUi = computed(() => ({
  ...forwardUi<ButtonSlots>(parts.value, 'retry'),
  root: undefined,
}))

const disabled = computed(() => !!(settings.value.disabled || item.value.disabled))
const loading = computed(() => tree.isLoading(item.value))
const failed = computed(() => tree.isFailed(item.value))
const check = computed(() => settings.value.checkable
  ? tree.checkState(item.value)
  : undefined)
const link = computed(() => disabled.value
  ? undefined
  : tree.link(item.value))

const attrs = computed(() => mergeProps(link.value?.attrs ?? {}, {
  'aria-setsize': row.bind['aria-setsize'],
  'aria-posinset': row.bind['aria-posinset'],
  'aria-checked': check.value === undefined
    ? undefined
    : check.value === 'indeterminate'
      ? 'mixed'
      : String(check.value),
  'aria-current': item.value.active
    ? 'page'
    : undefined,
  'aria-busy': loading.value
    ? 'true'
    : undefined,
}))

/** Where the line of each open item above is: in the middle of its arrow. */
function guideAt(depth: number): Record<string, string> {
  return { insetInlineStart: `calc(var(--mz-tree-padding) + ${depth} * (var(--mz-icon-size) + var(--mz-tree-gap)) + var(--mz-icon-size) / 2)` }
}
</script>

<template>
  <RekaTreeItem
    v-bind="attrs"
    :value="item"
    :level="row.level"
    :as="link ? link.is : 'div'"
    :disabled="disabled"
    :class="ui.row({ class: parts?.row })"
    :style="{ '--mz-tree-depth': row.level - 1 }"
    @select="tree.onSelect($event, item)"
    @toggle="tree.onToggle($event, item)"
  >
    <MRipple v-if="!disabled" :disable-animation="animationDisabled" :ui="rippleUi" />
    <template v-if="settings.guides">
      <span v-for="depth in row.level - 1" :key="depth" aria-hidden="true" :class="ui.guide({ class: parts?.guide })" :style="guideAt(depth - 1)" />
    </template>
    <span aria-hidden="true" :class="ui.toggle({ class: parts?.toggle })" @click="row.hasChildren && !disabled && ($event.stopPropagation(), tree.toggle(item))">
      <Spinner v-if="loading" :still="animationDisabled" :ui="spinnerUi" />
      <MIcon v-else-if="row.hasChildren" name="chevron_right" :class="ui.toggleIcon({ class: parts?.toggleIcon })" />
    </span>
    <MCheckbox
      v-if="check !== undefined"
      :model-value="check === true"
      :indeterminate="check === 'indeterminate'"
      :size="settings.size"
      :color="settings.color"
      :disabled="disabled"
      tabindex="-1"
      aria-hidden="true"
      :class="ui.checkbox({ class: parts?.checkbox })"
      :ui="checkboxUi"
      @update:model-value="tree.toggleCheck(item)"
      @click.stop
    />
    <slot name="item" :item="item" :level="row.level">
      <MIcon v-if="item.icon" :name="item.icon" :class="ui.icon({ class: parts?.icon })" />
      <span :class="ui.label({ class: parts?.label })">
        <slot name="label" :item="item" :level="row.level">
          <MHighlight v-if="tree.query.value" :text="item.label" :query="tree.query.value" :ui="highlightUi" />
          <template v-else>{{ item.label }}</template>
        </slot>
      </span>
      <span v-if="item.badge !== undefined" :class="ui.badge({ class: parts?.badge })">{{ item.badge }}</span>
      <span v-if="$slots.trailing" :class="ui.trailing({ class: parts?.trailing })">
        <slot name="trailing" :item="item" :level="row.level" />
      </span>
    </slot>
    <span v-if="failed" :class="ui.error({ class: parts?.error })">
      <MIcon name="error" :class="ui.errorIcon({ class: parts?.errorIcon })" />
      <span :class="ui.errorText({ class: parts?.errorText })">{{ settings.errorText }}</span>
      <MButton variant="text" size="xs" tabindex="-1" :class="ui.retry({ class: parts?.retry })" :ui="retryUi" @click.stop="tree.retry(item)">
        {{ settings.retryLabel }}
      </MButton>
    </span>
    <!-- Its own keys and clicks: they do not move through the tree or select the row. -->
    <span v-if="$slots.actions" :class="ui.actions({ class: parts?.actions })" @click.stop @keydown.stop>
      <slot name="actions" :item="item" :level="row.level" />
    </span>
  </RekaTreeItem>
</template>
