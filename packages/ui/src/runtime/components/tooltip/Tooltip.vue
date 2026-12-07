<script setup lang="ts">
import type { TooltipProps } from './tooltip'
import { TooltipArrow, TooltipContent, TooltipProvider, TooltipRoot, TooltipTrigger } from 'reka-ui'
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { isFocusReturning } from '../../internal/focusReturn'
import Portal from '../../internal/Portal.vue'
import { RADIUS_CLASS } from '../../utils/radius'
import { arrowClass, surfaceClass } from '../../utils/surface'
import { cutLeavingTooltips, isBrowsingTooltips, leaveTooltip, trackTooltip } from './recent'
import { tooltipMaterial } from './tooltip.material'
import { tooltipNormal } from './tooltip.normal'

// Attributes go to the element, so `<MTooltip><MButton /></MTooltip>` can be a dialog's `#trigger`.
defineOptions({ inheritAttrs: false })
const _props = withDefaults(defineProps<TooltipProps>(), {
  variant: 'plain',
  side: 'top',
  align: 'center',
  offset: 6,
  delay: 500,
  bordered: undefined,
  disableAnimation: undefined,
})
defineSlots<{
  /** The element the tooltip belongs to: one element or component that can have focus. */
  default?: () => unknown
  /** Replaces `text`, for markup. Nothing clickable: a tooltip cannot be reached with the keyboard. */
  content?: () => unknown
}>()
/** Whether the tooltip is shown. Works without `v-model` too. */
const open = defineModel<boolean>('open', { default: false })

const props = useDefaults(_props, 'MTooltip')
const { animationDisabled } = useMotionSetting(props)

const recipe = useThemeRecipe({ material: tooltipMaterial, normal: tooltipNormal })
/** The previous tooltip has only just gone, so this one opens at once. */
const instant = ref(false)
const ui = computed(() => recipe.value({
  variant: props.variant,
  hasArrow: props.arrow ?? false,
  animated: !animationDisabled.value,
}))

/** In the page: open, or still fading out. A closed tooltip leaves nothing in `<body>`. */
const present = ref(open.value)
const track = trackTooltip()
/** Stops waiting for this tooltip to fade out. */
let stopLeaving: (() => void) | undefined
watch(open, (isOpen) => {
  stopLeaving?.()
  stopLeaving = undefined
  if (isOpen) {
    cutLeavingTooltips()
    present.value = true
  }
  else if (present.value) {
    stopLeaving = leaveTooltip(() => {
      present.value = false
    })
  }
  track(isOpen)
})
onBeforeUnmount(() => {
  stopLeaving?.()
  track(false)
})

function onOpenChange(isOpen: boolean): void {
  // A closing dialog puts focus back on its button. The tooltip would open, and take the next Escape.
  if (!isOpen || !isFocusReturning())
    open.value = isOpen
}

function onAfterLeave(): void {
  present.value = open.value
  stopLeaving?.()
  stopLeaving = undefined
}

function onEnter(): void {
  instant.value = isBrowsingTooltips()
}
</script>

<template>
  <TooltipProvider ignore-non-keyboard-focus>
    <TooltipRoot
      :open="open"
      :delay-duration="instant ? 0 : props.delay"
      :disabled="props.disabled || !(props.text || $slots.content)"
      @update:open="onOpenChange"
    >
      <TooltipTrigger v-bind="$attrs" as-child @pointerenter="onEnter">
        <slot />
      </TooltipTrigger>

      <Portal v-if="present" :animation-disabled="animationDisabled">
        <TooltipContent
          :side="props.side"
          :align="props.align"
          :side-offset="props.offset"
          :collision-padding="8"
          :arrow-padding="8"
          :class="ui.root({ class: [
            props.radius && RADIUS_CLASS[props.radius],
            surfaceClass(props),
            instant && 'data-[state=delayed-open]:animate-none',
            props.ui?.root,
            props.class,
          ] })"
          :data-variant="props.variant"
          @after-leave="onAfterLeave"
        >
          <slot name="content">
            {{ props.text }}
          </slot>
          <TooltipArrow v-if="props.arrow" :width="12" :height="6" :class="ui.arrow({ class: [arrowClass(props), props.ui?.arrow] })">
            <path d="M0 0L6 6L12 0" stroke="none" />
            <path d="M0 0L6 6L12 0" fill="none" />
          </TooltipArrow>
        </TooltipContent>
      </Portal>
    </TooltipRoot>
  </TooltipProvider>
</template>
