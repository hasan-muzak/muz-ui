<script setup lang="ts">
import type { ComponentDefaults, MuzContext, ProviderLayer } from '../../config'
import type { ProviderProps } from './provider'
import { computed, provide } from 'vue'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { MUZ_CONTEXT } from '../../config'
import { themeRipple } from '../../utils/themes'
import { iconVars, tokensToVars } from '../../utils/tokens'

const props = withDefaults(defineProps<ProviderProps>(), { as: 'div', disableAnimation: undefined })

const parent = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(props)

function mergeDefaults(base: ComponentDefaults, own: ComponentDefaults | undefined): ComponentDefaults {
  if (!own)
    return base
  const merged: Record<string, object> = { ...base }
  for (const [name, value] of Object.entries(own)) {
    merged[name] = {
      ...merged[name],
      ...value,
    }
  }
  return merged as ComponentDefaults
}

const vars = computed(() => {
  const all = {
    ...iconVars(props.icons, true),
    ...tokensToVars(props.tokens),
  }
  return Object.keys(all).length
    ? all
    : undefined
})
const layer = computed<ProviderLayer>(() => ({
  'data-mz-theme': props.theme,
  'data-mz-scheme': props.scheme,
  'data-mz-shape': props.shape,
  'style': vars.value,
}))

const context: MuzContext = {
  theme: computed(() => props.theme ?? parent.theme.value),
  shape: computed(() => props.shape ?? parent.shape.value),
  // A subtree that switches theme gets that theme's ripple unless told otherwise.
  ripple: computed(() => props.ripple ?? (props.theme
    ? themeRipple(props.theme)
    : parent.ripple.value)),
  disableAnimation: animationDisabled,
  locale: computed(() => props.locale ?? parent.locale.value),
  icons: computed(() => ({
    ...parent.icons.value,
    ...props.icons,
  })),
  defaults: computed(() => mergeDefaults(parent.defaults.value, props.defaults)),
  portal: computed(() => props.local
    ? parent.portal.value
    : {
        layers: [...parent.portal.value.layers, layer.value],
        defaults: mergeDefaults(parent.portal.value.defaults, props.defaults),
      }),
}
provide(MUZ_CONTEXT, context)
</script>

<template>
  <component
    :is="props.as"
    class="contents"
    v-bind="layer"
    :data-mz-motion="motionAttr"
  >
    <slot />
  </component>
</template>
