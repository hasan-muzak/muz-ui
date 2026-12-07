<script setup lang="ts">
import type { OverlayCloseEvent } from '../../internal/useOverlay'
import type { RippleSlots } from '../ripple/ripple'
import type { FabMenuCloseReason, FabMenuItem, FabMenuProps, FabSlots } from './fab'
import { DropdownMenuContent, DropdownMenuItem, DropdownMenuRoot, DropdownMenuTrigger } from 'reka-ui'
import { computed, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import Portal from '../../internal/Portal.vue'
import { useDirection } from '../../internal/useDirection'
import { useLinkResolver } from '../../internal/useLink'
import { useOverlay } from '../../internal/useOverlay'
import { TONE_CLASS } from '../../utils/tone'
import { forwardUi } from '../../utils/ui'
import MIcon from '../icon/Icon.vue'
import MRipple from '../ripple/Ripple.vue'
import { fabMenuMaterial } from './fab.material'
import { fabMenuNormal } from './fab.normal'
import MFab from './Fab.vue'

/**
 * A FAB that opens a few related actions beside it, and is their close button while they are
 * open. Reka's dropdown menu does the roles, the arrow keys, Escape and the press outside.
 * Attributes such as `aria-label` go to the FAB.
 */
defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<FabMenuProps>(), {
  icon: 'add',
  closeIcon: 'close',
  variant: 'tonal',
  color: 'primary',
  size: 'md',
  visible: true,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** An action was chosen. */
  select: [item: FabMenuItem, event: Event]
  /** Someone asked to close the menu. `event.detail.reason` says how; call `event.preventDefault()` to keep it open. */
  close: [event: OverlayCloseEvent<FabMenuCloseReason>]
  /** The actions have finished their exit animation and left the page. */
  closed: []
}>()
/** Whether the actions are shown. */
const open = defineModel<boolean>('open', { default: false })

const props = useDefaults(_props, 'MFabMenu')
const { animationDisabled } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: fabMenuMaterial, normal: fabMenuNormal })

const { present, onAfterLeave, onCloseAutoFocus, close } = useOverlay<FabMenuCloseReason>(open, {
  kind: 'popover',
  onClose: event => emit('close', event),
  onClosed: () => emit('closed'),
})

// Reka reports only that the menu should close; what caused it comes just before.
let closedBy: FabMenuCloseReason = 'escape'
function onOpenChange(isOpen: boolean): void {
  const reason = closedBy
  closedBy = 'escape'
  isOpen
    ? open.value = true
    : close(reason)
}
// A FAB that shrinks away takes its actions with it.
watch(() => props.visible, (visible) => {
  if (!visible)
    open.value = false
})

/** Away from the edge the FAB floats at, lined up with its side of the screen. */
const side = computed(() => props.side ?? (props.position?.startsWith('top')
  ? 'bottom'
  : 'top'))
const align = computed(() => {
  if (props.align)
    return props.align
  if (props.position === 'top' || props.position === 'bottom')
    return 'center'
  return props.position?.endsWith('start')
    ? 'start'
    : 'end'
})
const itemSize = computed(() => {
  if (props.size === 'xs' || props.size === 'sm')
    return 'sm'
  return props.size === 'lg' || props.size === 'xl'
    ? 'lg'
    : 'md'
})
const ui = computed(() => recipe.value({
  variant: props.variant,
  size: itemSize.value,
  side: side.value,
  align: align.value,
  open: open.value,
}))
// The FAB's root is this one's `trigger` part, given as its class.
const triggerUi = computed(() => ({
  ...forwardUi<FabSlots>(props.ui, 'trigger'),
  root: undefined,
}))
const itemRippleUi = computed(() => forwardUi<RippleSlots>(props.ui, 'itemRipple'))
const direction = useDirection()

const linkTo = useLinkResolver()
const items = computed(() => (props.items ?? []).map((item, index, all) => ({
  item,
  link: item.disabled
    ? undefined
    : linkTo(item.to, item.href),
  // The one next to the FAB comes first.
  delay: (side.value === 'top'
    ? all.length - 1 - index
    : index) * 30,
})))

function choose(item: FabMenuItem, event: Event): void {
  closedBy = 'select'
  item.onSelect?.(event)
  emit('select', item, event)
}
</script>

<template>
  <DropdownMenuRoot :open="open" :dir="direction" :modal="false" @update:open="onOpenChange">
    <DropdownMenuTrigger as-child @click.capture="closedBy = 'trigger'">
      <MFab
        v-bind="$attrs"
        :label="props.label"
        :extended="!open"
        :variant="open ? 'filled' : props.variant"
        :color="props.color"
        :size="props.size"
        :elevation="props.elevation"
        :position="props.position"
        :absolute="props.absolute"
        :visible="props.visible"
        :scroll="props.scroll"
        :scroll-target="props.scrollTarget"
        :disabled="props.disabled"
        :radius="open ? 'full' : undefined"
        :disable-animation="props.disableAnimation"
        :class="ui.trigger({ class: props.ui?.trigger })"
        :ui="triggerUi"
        data-mz-fab-menu
        @scrolled="(away: boolean) => away && (open = false)"
      >
        <template #icon>
          <span :class="ui.icons({ class: props.ui?.icons })">
            <MIcon :name="props.icon" :class="ui.openIcon({ class: props.ui?.openIcon })" />
            <MIcon :name="props.closeIcon" :class="ui.closeIcon({ class: props.ui?.closeIcon })" />
          </span>
        </template>
      </MFab>
    </DropdownMenuTrigger>

    <Portal v-if="present" :animation-disabled="animationDisabled">
      <DropdownMenuContent
        as-child
        :side="side"
        :align="align"
        :side-offset="8"
        :collision-padding="8"
        @pointer-down-outside="closedBy = 'outside'"
        @focus-outside="closedBy = 'outside'"
        @close-auto-focus="onCloseAutoFocus"
        @after-leave="onAfterLeave"
      >
        <div :class="ui.list({ class: [TONE_CLASS[props.color ?? 'primary'], props.ui?.list, props.class] })">
          <DropdownMenuItem
            v-for="(entry, index) in items"
            :key="index"
            as-child
            :disabled="entry.item.disabled"
            @select="choose(entry.item, $event)"
          >
            <component
              :is="entry.link?.is ?? 'button'"
              v-bind="entry.link?.attrs"
              :type="entry.link ? undefined : 'button'"
              :class="ui.item({ class: props.ui?.item })"
              :style="{ '--mz-delay': entry.delay }"
            >
              <MRipple :disable-animation="props.disableAnimation" :ui="itemRippleUi" />
              <MIcon v-if="entry.item.icon" :name="entry.item.icon" :class="ui.itemIcon({ class: props.ui?.itemIcon })" />
              <span :class="ui.itemLabel({ class: props.ui?.itemLabel })">{{ entry.item.label }}</span>
            </component>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </Portal>
  </DropdownMenuRoot>
</template>
