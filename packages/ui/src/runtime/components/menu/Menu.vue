<script setup lang="ts" generic="T extends ListValue | ListValue[]">
import type { ListItemData, ListValue } from '../list/list'
import type { ListEntrySlots } from '../list/ListEntries'
import type { MenuCloseEvent, MenuCloseReason, MenuProps } from './menu'
import { ContextMenuContent, ContextMenuRoot, ContextMenuTrigger, DropdownMenuContent, DropdownMenuRoot, DropdownMenuTrigger } from 'reka-ui'
import { computed, provide, useAttrs, useSlots } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Portal from '../../internal/Portal.vue'
import { useDirection } from '../../internal/useDirection'
import { useOverlay } from '../../internal/useOverlay'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { baseTheme } from '../../utils/themes'
import { LIST, LIST_PARENT, provideSelection, rowsUi } from '../list/context'
import ListEntries from '../list/ListEntries'
import { menuMaterial } from './menu.material'
import { menuNormal } from './menu.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<MenuProps>(), {
  color: 'primary',
  size: 'md',
  closeOnSelect: true,
  side: 'bottom',
  align: 'start',
  offset: 4,
  modal: undefined,
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** With `items`: a row was chosen. */
  select: [item: ListItemData, event: MouseEvent]
  /** Someone asked to close the menu. `event.detail.reason` says how; call `event.preventDefault()` to keep it open. */
  close: [event: MenuCloseEvent]
  /** The menu has finished its exit animation and left the page. */
  closed: []
}>()
defineSlots<ListEntrySlots & {
  /** `MListItem`s, `MListGroup`s and `MDivider`s. Replaces `items`. */
  default?: () => unknown
  /** The button that opens and closes the menu, or with `context` the area to right-click. Receives `open`. */
  trigger?: (props: { open: boolean }) => unknown
  /** Stays above the rows when they scroll, such as who is signed in. Nothing clickable: the keys only reach the rows. */
  header?: () => unknown
  /** Stays below the rows when they scroll. Nothing clickable either. */
  footer?: () => unknown
}>()
/** Value of the selected item, or a list of values with `multiple`. */
const model = defineModel<T>()
/** Whether the menu is shown. Works without `v-model` too, with the `trigger` slot. */
const open = defineModel<boolean>('open', { default: false })

const props = useDefaults(_props, 'MMenu')
const attrs = useAttrs()
const slots = useSlots()
const { theme } = useMuzContext()
const { animationDisabled } = useMotionSetting(props)

const { present, opener, onAfterLeave, onCloseAutoFocus, close } = useOverlay<MenuCloseReason>(open, {
  kind: 'popover',
  onClose: event => emit('close', event),
  onClosed: () => emit('closed'),
})

// Material's rows go from edge to edge.
const variant = computed(() => props.variant ?? (baseTheme(theme.value) === 'material'
  ? 'flush'
  : 'inset'))
const recipe = useThemeRecipe({ material: menuMaterial, normal: menuNormal })
const ui = computed(() => recipe.value({
  variant: variant.value,
  matchWidth: !!props.matchWidth && !props.context,
  animated: !animationDisabled.value,
}))
/** Everything but `class`, which is often a width and only right for this one. */
const panel = computed(() => [
  props.radius && RADIUS_CLASS[props.radius],
  ...surfaceClass(props),
  props.ui?.root,
])
const submenu = computed(() => recipe.value({
  variant: variant.value,
  animated: !animationDisabled.value,
}))

// Reka reports only that the menu should close; what caused it comes just before.
let closedBy: MenuCloseReason = 'escape'
function onOutside(event: Event): void {
  closedBy = 'outside'
  // Without a trigger, a press on the button that opened it is followed by that
  // button's click, which would open the menu again.
  if (!slots.trigger && opener.value?.contains(event.target as Node))
    event.preventDefault()
}
function onTriggerClick(): void {
  closedBy = 'trigger'
}
function onOpenChange(isOpen: boolean): void {
  const reason = closedBy
  // The next request may follow one that was refused.
  closedBy = 'escape'
  isOpen
    ? open.value = true
    : close(reason)
}

provide(LIST, {
  kind: 'menu',
  look: computed(() => ({
    variant: variant.value,
    color: props.color,
    size: props.size,
    itemRadius: props.itemRadius,
  })),
  still: animationDisabled,
  rail: computed(() => false),
  guides: computed(() => false),
  navigation: computed(() => false),
  ui: computed(() => rowsUi(props.ui)),
  menu: {
    root: computed(() => submenu.value.root({ class: panel.value })),
    viewport: computed(() => submenu.value.viewport({ class: props.ui?.viewport })),
    choose(closes, isCheckbox) {
      const stays = !(closes ?? (!isCheckbox && props.closeOnSelect))
      if (!stays)
        closedBy = 'select'
      return stays
    },
  },
})
provide(LIST_PARENT, undefined)
provideSelection(model, () => props.multiple, true)

/** Start at what is selected, as a native menu does. */
function onOpenFocus(event: Event): void {
  const content = event.target as HTMLElement
  const selected = content.querySelector<HTMLElement>('[role="menuitemradio"][aria-checked="true"]:not([data-disabled]), [aria-current]:not([aria-current="false"], [data-disabled])')
  if (!selected)
    return
  event.preventDefault()
  selected.focus({ preventScroll: true })
  const viewport = selected.closest<HTMLElement>('[data-mz-viewport]')!
  // The button is measured from its row, the row from the viewport.
  const row = selected.parentElement!
  viewport.scrollTop = row.offsetTop - (viewport.clientHeight - row.offsetHeight) / 2
}
/** Reka gives focus back to the trigger. Without one it goes to what had it, unless it has moved on. */
function onCloseFocus(event: Event): void {
  onCloseAutoFocus(event)
  if (event.defaultPrevented || slots.trigger)
    return
  event.preventDefault()
  const active = document.activeElement
  if (!active || active === document.body || (event.target as Element).contains(active))
    opener.value?.focus({ preventScroll: true })
}

const parts = computed(() => props.context
  ? { root: ContextMenuRoot, trigger: ContextMenuTrigger, content: ContextMenuContent }
  : { root: DropdownMenuRoot, trigger: DropdownMenuTrigger, content: DropdownMenuContent })
const direction = useDirection()
const position = computed(() => props.context
  ? {}
  : {
      side: props.side,
      align: props.align,
      sideOffset: props.offset,
      reference: (props.anchor as Element | null) ?? undefined,
    })
/** Reka names a menu after its trigger. */
const name = computed(() => attrs['aria-label'] || attrs['aria-labelledby']
  ? { 'aria-labelledby': attrs['aria-labelledby'] as string | undefined }
  : {})
</script>

<template>
  <component :is="parts.root" :open="open" :dir="direction" :modal="props.modal ?? !!props.context" @update:open="onOpenChange">
    <component :is="parts.trigger" v-if="$slots.trigger" as-child @click.capture="onTriggerClick">
      <slot name="trigger" :open="open" />
    </component>

    <Portal v-if="present" :animation-disabled="animationDisabled">
      <component
        :is="parts.content"
        v-bind="{ ...$attrs, ...position }"
        as-child
        :collision-padding="8"
        @open-auto-focus="onOpenFocus"
        @pointer-down-outside="onOutside"
        @focus-outside="onOutside"
        @close-auto-focus="onCloseFocus"
        @after-leave="onAfterLeave"
      >
        <div v-bind="name" :class="ui.root({ class: [...panel, props.class] })">
          <div v-if="$slots.header" :class="ui.header({ class: props.ui?.header })">
            <slot name="header" />
          </div>
          <div data-mz-viewport :class="ui.viewport({ class: props.ui?.viewport })">
            <slot>
              <ListEntries :items="props.items" :rows="$slots" @choose="(item: ListItemData, event: MouseEvent) => emit('select', item, event)" />
            </slot>
          </div>
          <div v-if="$slots.footer" :class="ui.footer({ class: props.ui?.footer })">
            <slot name="footer" />
          </div>
        </div>
      </component>
    </Portal>
  </component>
</template>
