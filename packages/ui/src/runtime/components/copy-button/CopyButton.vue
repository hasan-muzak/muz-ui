<script setup lang="ts">
import type { ButtonSlots } from '../button/button'
import type { TooltipSlots } from '../tooltip/tooltip'
import type { CopyButtonProps } from './copy-button'
import { useClipboard } from '@vueuse/core'
import { computed, ref, useSlots } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { forwardUi } from '../../utils/ui'
import MButton from '../button/Button.vue'
import MTooltip from '../tooltip/Tooltip.vue'
import { copyButtonMaterial } from './copy-button.material'
import { copyButtonNormal } from './copy-button.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CopyButtonProps>(), {
  label: 'Copy',
  copiedLabel: 'Copied',
  duration: 1500,
  variant: 'text',
  size: 'xs',
  tooltip: true,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** It copied this. */
  copy: [value: string]
}>()
defineSlots<{
  /** A label beside the icon, which makes it a button with text. */
  default?: (props: { copied: boolean }) => unknown
}>()

const props = useDefaults(_props, 'MCopyButton')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: copyButtonMaterial, normal: copyButtonNormal })
const ui = computed(() => recipe.value())
// The button's root is this one's `button` part, given as its class.
const buttonUi = computed(() => ({
  ...forwardUi<ButtonSlots>(props.ui, 'button'),
  root: undefined,
}))
const tooltipUi = computed(() => forwardUi<TooltipSlots>(props.ui, 'tooltip'))
const slots = useSlots()

// `legacy` copies on a page without HTTPS too, such as an app on a local network.
const { copy, copied } = useClipboard({ legacy: true, copiedDuring: props.duration })

async function onClick(): Promise<void> {
  const text = typeof props.value === 'function'
    ? props.value()
    : String(props.value)
  await copy(text)
  emit('copy', text)
}

const name = computed(() => copied.value
  ? props.copiedLabel
  : props.label)
const withTooltip = computed(() => props.tooltip && !slots.default)
/** Open by hover or focus, and kept open while it says it copied: a press would close it. */
const hovered = ref(false)
</script>

<template>
  <span :class="ui.root({ class: [props.ui?.root, props.class] })" :data-mz-motion="motionAttr">
    <MTooltip
      :open="hovered || copied"
      :text="name"
      :disabled="!withTooltip || props.disabled"
      :disable-animation="animationDisabled"
      :ui="tooltipUi"
      @update:open="hovered = $event"
    >
      <MButton
        v-bind="$attrs"
        :variant="props.variant"
        :size="props.size"
        :icon="copied ? 'check' : 'content_copy'"
        :disabled="props.disabled"
        :aria-label="$slots.default ? undefined : name"
        :data-copied="copied || undefined"
        :disable-animation="animationDisabled"
        :class="ui.button({ class: props.ui?.button })"
        :ui="buttonUi"
        @click="onClick"
      >
        <template v-if="$slots.default" #default>
          <slot :copied="copied" />
        </template>
      </MButton>
    </MTooltip>
    <!-- The label changes on a button that has focus, which a screen reader does not say again. -->
    <span role="status" class="sr-only">{{ copied ? props.copiedLabel : '' }}</span>
  </span>
</template>
