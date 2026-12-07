<script setup lang="ts" generic="T extends TabValue">
import type { VNode } from 'vue'
import type { TabData, TabsProps, TabValue } from './tabs'
import { TabsList, TabsRoot } from 'reka-ui'
import { computed, Fragment, isVNode, provide, ref, shallowRef, useAttrs, useSlots, useTemplateRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useDirection } from '../../internal/useDirection'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import { TABS } from './context'
import MTab from './Tab.vue'
import MTabPanel from './TabPanel.vue'
import { tabsMaterial } from './tabs.material'
import { tabsNormal } from './tabs.normal'
import { useIndicator } from './useIndicator'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TabsProps>(), {
  variant: 'primary',
  color: 'primary',
  size: 'md',
  orientation: 'horizontal',
  align: 'start',
  mount: 'visited',
  nav: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** `MTab`s. Replaces `items`. */
  default?: () => unknown
  /** `MTabPanel`s. Leave it out to show the content yourself. */
  panels?: () => unknown
  /** At the end of the bar, such as a button that adds something. */
  actions?: () => unknown
  /** With `items`: replaces each label. */
  label?: (props: { item: TabData, index: number }) => unknown
  /** With `items`: replaces each icon. */
  icon?: (props: { item: TabData, index: number }) => unknown
  /** With `items`: content of each panel. */
  panel?: (props: { item: TabData, index: number }) => unknown
}>()
/** Value of the selected tab. Without one it is the first. Works without `v-model`; a plain value is then the initial state. */
const model = defineModel<T>()

const props = useDefaults(_props, 'MTabs')
const attrs = useAttrs()
const slots = useSlots()
const { animationDisabled, motionAttr } = useMotionSetting(props)

const isVertical = computed(() => props.orientation === 'vertical')
const nav = computed(() => props.nav ?? !!props.items?.some(item => item.to !== undefined || item.href !== undefined))

/** The first tab in a slot, so that the server selects it too. */
function firstIn(nodes: unknown): TabValue | undefined {
  for (const node of Array.isArray(nodes)
    ? nodes
    : []) {
    const vnode = node as VNode
    if (!isVNode(vnode))
      continue
    const { value, disabled } = vnode.props ?? {}
    const found = vnode.type === MTab
      ? (disabled === undefined || disabled === false
          ? value
          : undefined)
      : vnode.type === Fragment
        ? firstIn(vnode.children)
        : undefined
    if (found !== undefined)
      return found
  }
}
const tabValue = (item: TabData, index: number): TabValue => item.value ?? index
/** The first tab that says it is there, when they are inside components of the app. */
const offered = ref<TabValue>()
const first = shallowRef<TabValue>()
const selected = computed(() => model.value !== undefined || nav.value
  ? model.value
  : first.value)
/** A slot may only be read while rendering, and it is read again when its tabs change. */
function select(): TabValue | undefined {
  if (model.value === undefined && !nav.value) {
    const index = props.items?.findIndex(item => !item.disabled) ?? -1
    first.value = slots.default
      ? firstIn(slots.default()) ?? offered.value
      : index < 0
        ? undefined
        : tabValue(props.items![index]!, index)
  }
  return selected.value
}

const recipe = useThemeRecipe({ material: tabsMaterial, normal: tabsNormal })
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: props.size,
  orientation: props.orientation,
  align: props.align,
  stretch: props.stretch,
  stacked: props.stacked,
  boxed: props.variant === 'tonal' || props.variant === 'segmented',
}))

provide(TABS, {
  props,
  ui,
  still: animationDisabled,
  nav,
  selected,
  mount: computed(() => props.mount ?? 'visited'),
  offer(value) {
    offered.value ??= value
  },
})

const direction = useDirection()
const list = useTemplateRef<HTMLElement>('list')
const { more, scroll } = useIndicator(list, () => animationDisabled.value)
const hasPanels = computed(() => !nav.value && !!props.items?.some(item => slots.panel || item.content !== undefined))

/** A name belongs to the tabs, everything else to the root. */
const LABELS = ['aria-label', 'aria-labelledby']
const split = computed(() => {
  const entries = Object.entries(attrs)
  return {
    root: Object.fromEntries(entries.filter(([key]) => !LABELS.includes(key))),
    list: Object.fromEntries(entries.filter(([key]) => LABELS.includes(key))),
  }
})
</script>

<!-- Reka reads these settings once, so a change needs a new root. The selection lives here and survives. -->
<template>
  <component
    :is="nav ? 'div' : TabsRoot"
    :key="`${nav}-${props.manual}`"
    v-bind="{ ...split.root,
              ...(nav ? {} : {
                'modelValue': select(),
                'dir': direction,
                'orientation': props.orientation,
                'activationMode': props.manual ? 'manual' : 'automatic',
                'unmountOnHide': false,
                'onUpdate:modelValue': (value: TabValue) => { model = value as T },
              }) }"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :data-variant="props.variant"
    :data-mz-motion="motionAttr"
  >
    <MProvider local :disable-animation="props.disableAnimation">
      <div :class="ui.header({ class: [TONE_CLASS[props.color ?? 'primary'], props.ui?.header] })">
        <component :is="nav ? 'nav' : 'div'" v-bind="nav ? split.list : {}" :class="ui.bar({ class: [props.radius && RADIUS_CLASS[props.radius], props.ui?.bar] })">
          <component :is="nav ? 'div' : TabsList" v-bind="nav ? {} : { ...split.list, asChild: true }">
            <div
              ref="list"
              :class="ui.list({ class: props.ui?.list })"
              :data-more-start="more.start && !isVertical ? '' : undefined"
              :data-more-end="more.end && !isVertical ? '' : undefined"
            >
              <slot>
                <MTab v-for="(item, index) in props.items" :key="tabValue(item, index)" v-bind="{ ...item, content: undefined }" :value="tabValue(item, index)" :ui="item.ui">
                  <template v-if="$slots.label" #default>
                    <slot name="label" :item="item" :index="index" />
                  </template>
                  <template v-if="$slots.icon" #icon>
                    <slot name="icon" :item="item" :index="index" />
                  </template>
                </MTab>
              </slot>
            </div>
          </component>
          <!-- For a mouse without a second wheel. The keys and a finger scroll by themselves. -->
          <template v-if="!isVertical">
            <button v-if="more.start" type="button" tabindex="-1" aria-hidden="true" :class="ui.scroll({ class: ['start-0', props.ui?.scroll] })" @click="scroll(-1)">
              <MIcon name="chevron_left" :class="ui.scrollIcon({ class: props.ui?.scrollIcon })" />
            </button>
            <button v-if="more.end" type="button" tabindex="-1" aria-hidden="true" :class="ui.scroll({ class: ['end-0', props.ui?.scroll] })" @click="scroll(1)">
              <MIcon name="chevron_right" :class="ui.scrollIcon({ class: props.ui?.scrollIcon })" />
            </button>
          </template>
        </component>
        <div v-if="$slots.actions" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions" />
        </div>
      </div>
      <slot name="panels">
        <template v-if="hasPanels">
          <MTabPanel v-for="(item, index) in props.items" :key="tabValue(item, index)" :value="tabValue(item, index)">
            <slot name="panel" :item="item" :index="index">
              {{ item.content }}
            </slot>
          </MTabPanel>
        </template>
      </slot>
    </MProvider>
  </component>
</template>
