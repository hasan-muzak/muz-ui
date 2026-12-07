<script setup lang="ts">
import type { PopoverSlots } from '../popover/popover'
import type { TagData, TagGroupProps, TagSlots } from './tag'
import { createReusableTemplate } from '@vueuse/core'
import { computed, provide } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { lookDefaults } from '../../internal/useChoiceGroup'
import { forwardUi } from '../../utils/ui'
import MPopover from '../popover/Popover.vue'
import MProvider from '../provider/Provider.vue'
import { TAG_UI } from './tag'
import { tagGroupMaterial } from './tag.material'
import { tagGroupNormal } from './tag.normal'
import MTag from './Tag.vue'

defineOptions({ inheritAttrs: false })

// The look has no defaults here, so what is not set comes from `MTag`.
const _props = withDefaults(defineProps<TagGroupProps>(), {
  moreLabel: 'more',
  removable: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** Someone asked to remove a tag. With `v-model:tags` it is taken out for you. */
  'remove': [tag: string | TagData, index: number]
  /** The list without the tag. Not listening to it keeps the tag until you change `tags`. */
  'update:tags': [tags: (string | TagData)[]]
}>()
defineSlots<{
  /** Replaces each tag. Call `remove` to take it out. */
  tag?: (props: { tag: TagData, index: number, remove: () => void }) => unknown
}>()
const props = useDefaults(_props, 'MTagGroup')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: tagGroupMaterial, normal: tagGroupNormal })
const ui = computed(() => recipe.value({ size: props.size }))
// Every tag in it, also those of the `tag` slot, takes the `tag*` parts first.
provide(TAG_UI, computed(() => forwardUi<TagSlots>(props.ui, 'tag')))
// Their roots are this one's `more` and `popover` parts.
const moreUi = computed(() => ({
  ...forwardUi<TagSlots>(props.ui, 'more'),
  root: undefined,
}))
const popoverUi = computed<PopoverSlots>(() => ({
  ...forwardUi<PopoverSlots>(props.ui, 'popover'),
  root: ui.value.popover({ class: props.ui?.popover }),
}))
const defaults = computed(() => lookDefaults('MTag', props, [
  'variant',
  'color',
  'size',
  'radius',
  'removable',
  'removeLabel',
]))

const [DefineItem, Item] = createReusableTemplate<{ tag: TagData, index: number }>()

const items = computed(() => (props.tags ?? []).map((tag, index) => {
  const data: TagData = typeof tag === 'string'
    ? { label: tag }
    : tag
  return {
    tag: data,
    index,
    key: String(data.value ?? `${data.name ?? ''}:${data.label}`),
  }
}))
const shown = computed(() => props.max === undefined
  ? items.value
  : items.value.slice(0, Math.max(0, props.max)))
const hidden = computed(() => items.value.slice(shown.value.length))

function remove(index: number): void {
  const before = props.tags ?? []
  emit('remove', before[index]!, index)
  emit('update:tags', before.filter((_, other) => other !== index))
}

/** A leaving tag no longer takes up space, so the others can close the gap at once. It stays where it was. */
function pin(el: Element): void {
  const { offsetLeft, offsetTop, offsetWidth, style } = el as HTMLElement
  style.left = `${offsetLeft}px`
  style.top = `${offsetTop}px`
  style.width = `${offsetWidth}px`
}
</script>

<template>
  <DefineItem v-slot="{ tag, index }">
    <slot name="tag" :tag="tag" :index="index" :remove="() => remove(index)">
      <MTag
        :label="tag.label"
        :name="tag.name"
        :icon="tag.icon"
        :dot="tag.dot"
        :avatar="tag.avatar"
        :color="tag.color"
        :href="tag.href"
        :removable="tag.removable"
        :loading="tag.loading"
        :disabled="tag.disabled || props.disabled"
        :ui="tag.ui"
        @remove="remove(index)"
      />
    </slot>
  </DefineItem>

  <MProvider local :defaults="defaults" :disable-animation="props.disableAnimation">
    <TransitionGroup
      v-bind="$attrs"
      tag="ul"
      role="list"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
      :data-mz-motion="motionAttr"
      :css="!animationDisabled"
      move-class="transition-transform motion-200 ease-standard"
      enter-active-class="transition-[opacity,scale] motion-200 ease-standard"
      enter-from-class="scale-90 opacity-0"
      leave-active-class="pointer-events-none absolute transition-[opacity,scale] motion-150 ease-standard"
      leave-to-class="scale-90 opacity-0"
      @before-leave="pin"
    >
      <li v-for="item in shown" :key="item.key" :class="ui.item({ class: props.ui?.item })">
        <Item :tag="item.tag" :index="item.index" />
      </li>
      <li v-if="hidden.length" key="mz-more" :class="ui.countItem({ class: props.ui?.countItem })">
        <MPopover :ui="popoverUi">
          <template #trigger>
            <MTag as="button" :removable="false" color="neutral" :class="ui.more({ class: props.ui?.more })" :ui="moreUi">
              +{{ hidden.length }}<span class="sr-only">&nbsp;{{ props.moreLabel }}</span>
            </MTag>
          </template>
          <MProvider local :defaults="defaults">
            <ul role="list" :class="ui.root({ class: ui.hiddenList({ class: props.ui?.hiddenList }) })">
              <li v-for="item in hidden" :key="item.key" :class="ui.item({ class: props.ui?.item })">
                <Item :tag="item.tag" :index="item.index" />
              </li>
            </ul>
          </MProvider>
        </MPopover>
      </li>
    </TransitionGroup>
  </MProvider>
</template>
