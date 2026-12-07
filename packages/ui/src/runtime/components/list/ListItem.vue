<script setup lang="ts">
import type { Component, FunctionalComponent } from 'vue'
import type { SpinnerSlots } from '../../internal/spinner'
import type { AvatarSlots } from '../avatar/avatar'
import type { RippleSlots } from '../ripple/ripple'
import type { ListItemProps } from './list'
import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from 'reka-ui'
import { computed, getCurrentInstance, h, inject, mergeProps, onMounted, provide, ref, useAttrs, useId, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Portal from '../../internal/Portal.vue'
import Spinner from '../../internal/Spinner.vue'
import { useLink } from '../../internal/useLink'
import { RADIUS_CLASS } from '../../utils/radius'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi, mergeUi } from '../../utils/ui'
import { partAvatarProps } from '../avatar/avatar'
import MAvatar from '../avatar/Avatar.vue'
import MIcon from '../icon/Icon.vue'
import MMenu from '../menu/Menu.vue'
import MRipple from '../ripple/Ripple.vue'
import MTooltip from '../tooltip/Tooltip.vue'
import { containsActive, LIST_PARENT, LIST_SELECTION, useList } from './context'
import { listMaterial } from './list.material'
import { listNormal } from './list.normal'
import ListEntries from './ListEntries'
import MListGroup from './ListGroup.vue'
import MListItem from './ListItem.vue'

/**
 * One row, wherever it is: in a list, folded out under another one, in a rail,
 * in a menu or a submenu. The list or menu around it says which.
 */
defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ListItemProps>(), {
  // Would otherwise be `false` when absent.
  value: undefined,
  closeOnSelect: undefined,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Text. Replaces `title`. */
  default?: () => unknown
  /** Replaces the description. */
  description?: () => unknown
  /** Replaces the icon or picture. */
  leading?: () => unknown
  /** Replaces the text at the end. It is part of the button, so nothing clickable. */
  trailing?: () => unknown
  /** Buttons next to the row, outside of its own button. Not in a menu or a rail. */
  actions?: () => unknown
  /** `MListItem`s inside it. Replaces `items`. */
  items?: () => unknown
}>()
/** Whether it is checked. With it, the row is a checkbox. */
const model = defineModel<boolean | undefined>({ default: undefined })
/** Whether the items inside it are shown. Works without `v-model` too; a plain value is then the initial state. */
const open = defineModel<boolean | undefined>('open', { default: undefined })

const props = useDefaults(_props, 'MListItem')
const attrs = useAttrs()
const id = useId()
const list = useList('MListItem')
/** What the list gives every row (`itemTitle` and so on), then its own `ui`. */
const parts = computed(() => mergeUi(list.ui?.value.item, props.ui))
const avatarUi = computed(() => forwardUi<AvatarSlots>(parts.value, 'avatar'))
const rippleUi = computed(() => forwardUi<RippleSlots>(parts.value, 'ripple'))
const toggleRippleUi = computed(() => forwardUi<RippleSlots>(parts.value, 'toggleRipple'))
const spinnerUi = computed(() => forwardUi<SpinnerSlots>(parts.value, 'spinner'))
const { menu } = list
const parent = inject(LIST_PARENT, undefined)
const selection = inject(LIST_SELECTION, undefined)
const { motionAttr } = useMotionSetting(props)
const still = computed(() => props.disableAnimation ?? list.still.value)

const hasItems = computed(() => !!(slots.items || props.items?.length))
const inRail = computed(() => !menu && list.rail.value)
/** Its items are below it. */
const folds = computed(() => !menu && !inRail.value && hasItems.value)
const inactive = computed(() => !!(props.disabled || props.loading))

// ── What it is ──────────────────────────────────────────────────────────────
const link = useLink(props)
/** It leads somewhere and has items too, so folding them out takes a button of its own. */
const splits = computed(() => folds.value && !!(link.value || props.as))

const given = getCurrentInstance()!.vnode.props ?? {}
const isCheckbox = 'modelValue' in given || 'model-value' in given
const isOption = computed(() => !isCheckbox && !!selection && props.value !== undefined && !hasItems.value)
const isRadio = computed(() => isOption.value && !selection!.multiple())
const checked = computed(() => isCheckbox
  ? !!model.value
  : isOption.value && selection!.has(props.value!))
/** It has a check mark. One selected row in a list is the current one instead. */
const checkable = computed(() => isCheckbox || (isOption.value && (!!menu || !isRadio.value)))
const active = computed(() => !!props.active || checked.value || (inRail.value && containsActive(props.items, selection)))

const tag = computed(() => props.as ?? (link.value && !inactive.value && !(inRail.value && hasItems.value)
  ? link.value.is
  // Not a button in a menu: Reka handles the keys, and Firefox would add a click on Space.
  : menu
    ? 'div'
    : link.value && !hasItems.value
      ? 'a'
      : 'button'))
const isButton = computed(() => tag.value === 'button')

function toggle(): void {
  if (isCheckbox)
    model.value = !model.value
  else if (isOption.value)
    selection!.select(props.value!)
}
const actionAttrs = computed(() => {
  const { style: _style, ...rest } = attrs
  const isPage = !!link.value || !!props.as
  return mergeProps(rest, {
    ...(tag.value === link.value?.is && !inactive.value
      ? link.value?.attrs
      : {}),
    'type': isButton.value
      ? 'button'
      : undefined,
    'disabled': (isButton.value && inactive.value) || undefined,
    'aria-disabled': !isButton.value && inactive.value
      ? 'true'
      : undefined,
    'aria-busy': props.loading
      ? 'true'
      : undefined,
    // A router link sets its own.
    ...(active.value && !checkable.value
      ? {
          'aria-current': isPage
            ? 'page'
            : 'true',
        }
      : {}),
    ...(checkable.value
      ? {
          'role': menu
            ? `menuitem${isRadio.value ? 'radio' : 'checkbox'}`
            : 'checkbox',
          'aria-checked': checked.value
            ? 'true'
            : 'false',
        }
      : {}),
    'data-disabled': inactive.value
      ? ''
      : undefined,
    'data-mz-action': '',
    ...(menu
      ? {}
      : { onClick: toggle }),
  })
})

// ── The items inside it ─────────────────────────────────────────────────────
const opened = list.opened
const isOpen = computed({
  get: () => opened && props.value !== undefined
    ? !!opened.value?.includes(props.value)
    : !!open.value,
  set(value) {
    if (opened && props.value !== undefined) {
      const others = (opened.value ?? []).filter(other => other !== props.value)
      opened.value = value
        ? [...others, props.value]
        : others
    }
    else {
      open.value = value
    }
  },
})
function reveal(): void {
  if (!menu && !isOpen.value)
    isOpen.value = true
  parent?.reveal()
}
// From data it is known before the first render, so the server sends it unfolded.
if (!menu && !opened && open.value === undefined && containsActive(props.items, selection))
  open.value = true

const row = useTemplateRef<HTMLElement>('row')
onMounted(() => {
  if (row.value?.matches(':has(> [aria-current]:not([aria-current="false"]))'))
    parent?.reveal()
})
watch(active, (isActive) => {
  if (isActive && !checkable.value)
    parent?.reveal()
})
provide(LIST_PARENT, {
  level: (parent?.level ?? 0) + 1,
  reveal,
})

/** A submenu in the page: open, or still animating out. */
const present = ref(false)
watch(isOpen, (value) => {
  if (menu && value)
    present.value = true
}, { immediate: true })

// ── How it looks ────────────────────────────────────────────────────────────
const recipe = useThemeRecipe({ material: listMaterial, normal: listNormal })
const ui = computed(() => recipe.value({
  kind: list.kind,
  variant: list.look.value.variant,
  size: list.look.value.size,
  rail: inRail.value,
  colored: !!props.color,
  guides: list.guides.value,
  navigation: list.navigation.value,
}))

// ── What is around it ───────────────────────────────────────────────────────
const Nothing: FunctionalComponent = (_, { slots }) => slots.default?.() as any
const inner = () => slots.items?.() ?? h(ListEntries, { items: props.items })
/** A menu starts without the selection of the list it is in. These items are still the list's. */
const Options = {
  setup(_: unknown, { slots }: { slots: { default?: () => unknown } }) {
    provide(LIST_SELECTION, selection)
    return () => slots.default?.()
  },
} as Component

/** In a rail: the items as a menu next to the icon, under the name that is hidden there. */
const Flyout: FunctionalComponent = (_, context) => h(MMenu, {
  side: 'right',
  align: 'start',
  offset: 8,
  size: list.look.value.size,
  color: list.look.value.color,
  disableAnimation: props.disableAnimation,
}, {
  trigger: () => context.slots.default?.(),
  default: () => h(Options, () => h(MListGroup, {
    label: props.title,
  }, {
    ...(slots.default
      ? {
          label: () => slots.default!(),
        }
      : {}),
    default: () => [
      link.value && h(MListItem, {
        title: props.title,
        icon: props.icon,
        href: props.href,
        to: props.to,
        active: props.active,
      }),
      inner(),
    ],
  })),
})
const shell = computed<{ is: string | Component, attrs: Record<string, unknown> }>(() => {
  const toggles = {
    'open': isOpen.value,
    'onUpdate:open': (value: boolean) => {
      isOpen.value = value
    },
  }
  if (menu) {
    return hasItems.value
      ? { is: DropdownMenuSub, attrs: toggles }
      : { is: Nothing, attrs: {} }
  }
  const item = {
    class: ui.value.item({ class: parts.value?.item }),
  }
  return folds.value
    ? {
        is: CollapsibleRoot,
        attrs: {
          as: 'li',
          unmountOnHide: false,
          disabled: inactive.value && !splits.value,
          ...toggles,
          ...item,
        },
      }
    : { is: 'li', attrs: item }
})

function onSelect(event: Event): void {
  toggle()
  if (menu!.choose(props.closeOnSelect, checkable.value && !isRadio.value))
    event.preventDefault()
}
/** What Reka looks for when someone types. Without it the name of the icon is part of the text. */
const text = useTemplateRef<HTMLElement>('text')
const textValue = ref(props.title)
onMounted(() => {
  if (slots.default)
    textValue.value = text.value?.textContent?.trim()
})
const wrapper = computed<{ is: Component, attrs: Record<string, unknown> }>(() => {
  if (menu) {
    const item = {
      asChild: true,
      disabled: inactive.value,
      textValue: slots.default
        ? textValue.value
        : props.title,
    }
    return hasItems.value
      ? { is: DropdownMenuSubTrigger, attrs: item }
      : {
          is: DropdownMenuItem,
          attrs: { ...item, onSelect },
        }
  }
  if (inRail.value) {
    return hasItems.value
      ? { is: Flyout, attrs: {} }
      : {
          is: MTooltip,
          attrs: {
            text: props.title,
            side: 'right',
            delay: 0,
            disableAnimation: props.disableAnimation,
          },
        }
  }
  return folds.value && !splits.value
    ? {
        is: CollapsibleTrigger,
        attrs: { asChild: true },
      }
    : { is: Nothing, attrs: {} }
})

const radius = computed(() => props.radius ?? list.look.value.itemRadius)
const hasLeading = computed(() => !!(slots.leading || props.icon || props.avatar || props.loading || props.inset))
</script>

<template>
  <component :is="shell.is" v-bind="shell.attrs">
    <div
      ref="row"
      :class="ui.row({ class: [TONE_CLASS[props.color ?? list.look.value.color ?? 'primary'], radius && RADIUS_CLASS[radius], parts?.row, props.class] })"
      :style="$attrs.style as string"
      :data-active="active ? '' : undefined"
      :data-disabled="inactive ? '' : undefined"
      :data-mz-motion="motionAttr"
    >
      <component :is="wrapper.is" v-bind="wrapper.attrs">
        <component :is="tag" v-bind="actionAttrs" :class="ui.action({ class: parts?.action })">
          <MRipple v-if="!inactive" :disable-animation="still" :ui="rippleUi" />
          <span v-if="hasLeading" :class="ui.leading({ class: parts?.leading })">
            <Spinner v-if="props.loading" :still="still" :ui="spinnerUi" />
            <slot v-else name="leading">
              <MAvatar v-if="props.avatar" v-bind="partAvatarProps(props.avatar, props.title)" :class="ui.avatar({ class: parts?.avatar })" :ui="avatarUi" />
              <MIcon v-else-if="props.icon" :name="props.icon" :class="ui.icon({ class: parts?.icon })" />
            </slot>
          </span>
          <!-- Something to see in a rail. The name is read from the text. -->
          <span v-else-if="inRail" aria-hidden="true" :class="ui.leading({ class: ['uppercase', parts?.leading] })">{{ props.title?.charAt(0) }}</span>
          <span :class="ui.text({ class: parts?.text })">
            <span :id="`${id}-title`" ref="text" :class="ui.title({ class: parts?.title })"><slot>{{ props.title }}</slot></span>
            <span v-if="$slots.description || props.description" :class="ui.description({ class: parts?.description })">
              <slot name="description">{{ props.description }}</slot>
            </span>
          </span>
          <template v-if="!inRail">
            <span v-if="$slots.trailing || props.trailing !== undefined" :class="ui.trailing({ class: parts?.trailing })">
              <slot name="trailing">{{ props.trailing }}</slot>
            </span>
            <span v-if="checkable" :class="ui.check({ class: parts?.check })">
              <MIcon v-if="checked" name="check" />
            </span>
            <MIcon v-if="hasItems && !splits" :name="menu ? 'chevron_right' : 'expand_more'" :class="ui.arrow({ class: [folds && isOpen && 'rotate-180', parts?.arrow] })" />
          </template>
        </component>
      </component>
      <div v-if="!menu && !inRail && ($slots.actions || splits)" :class="ui.actions({ class: parts?.actions })">
        <slot name="actions" />
        <CollapsibleTrigger v-if="splits" :aria-labelledby="`${id}-title`" :class="ui.toggle({ class: parts?.toggle })">
          <MRipple :disable-animation="still" :ui="toggleRippleUi" />
          <MIcon name="expand_more" :class="ui.arrow({ class: [isOpen && 'rotate-180', parts?.arrow] })" />
        </CollapsibleTrigger>
      </div>
    </div>

    <CollapsibleContent v-if="folds" :class="ui.panel({ animated: !still, class: parts?.panel })">
      <ul role="list" :aria-labelledby="`${id}-title`" :class="ui.items({ class: parts?.items })" :style="{ '--mz-list-level': (parent?.level ?? 0) + 1 }">
        <slot name="items">
          <ListEntries :items="props.items" />
        </slot>
      </ul>
    </CollapsibleContent>

    <Portal v-if="menu && hasItems && present" :animation-disabled="still">
      <DropdownMenuSubContent
        as-child
        :side-offset="2"
        :align-offset="-4"
        :collision-padding="8"
        @after-leave="present = isOpen"
      >
        <div :class="menu.root.value">
          <div :class="menu.viewport.value">
            <slot name="items">
              <ListEntries :items="props.items" />
            </slot>
          </div>
        </div>
      </DropdownMenuSubContent>
    </Portal>
  </component>
</template>
