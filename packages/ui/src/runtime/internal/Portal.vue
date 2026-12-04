<script setup lang="ts">
import { DialogPortal } from 'reka-ui'
import { computed, h, provide, useSlots } from 'vue'
import { useMuzContext } from '../composables/useMuz'
import { MUZ_CONTEXT } from '../config'

/**
 * Renders an overlay at the end of `<body>` as if it were still where it was
 * written. Vue carries provided values through a teleport, but the theme,
 * scheme and tokens are attributes on `<MProvider>` elements, which the overlay
 * has left. This repeats those elements around it, one for one, so the cascade
 * gives the same result.
 *
 * Not exported: the base of every overlay component.
 */
const props = defineProps<{
  /** The overlay's resolved setting, for its CSS and everything inside. */
  animationDisabled: boolean
}>()
const slots = useSlots()

const context = useMuzContext()
provide(MUZ_CONTEXT, {
  ...context,
  // Without what a component sets for its own parts: a dialog opened from an
  // alert's actions is not one of the alert's actions.
  defaults: computed(() => context.portal.value.defaults),
  disableAnimation: computed(() => props.animationDisabled),
})

function Layers() {
  const motion = props.animationDisabled
    ? 'none'
    : 'full'
  return context.portal.value.layers.reduceRight(
    (children, layer) => h('div', { class: 'contents', ...layer }, [children]),
    h('div', { 'class': 'contents', 'data-mz-motion': motion }, slots.default?.()),
  )
}
</script>

<template>
  <DialogPortal>
    <Layers />
  </DialogPortal>
</template>
