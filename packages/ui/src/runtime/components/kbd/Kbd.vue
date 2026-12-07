<script setup lang="ts">
import type { KeyPlatform } from '../../utils/keys'
import type { KbdProps } from './kbd'
import { computed, onMounted, shallowRef } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { currentPlatform, readKey, splitKeys } from '../../utils/keys'
import { RADIUS_CLASS } from '../../utils/radius'
import MIcon from '../icon/Icon.vue'
import { kbdMaterial } from './kbd.material'
import { kbdNormal } from './kbd.normal'

const _props = withDefaults(defineProps<KbdProps>(), {
  variant: 'tonal',
  size: 'md',
  icons: true,
})
defineSlots<{
  /** One key with something else on it. Replaces `keys`. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MKbd')
const recipe = useThemeRecipe({ material: kbdMaterial, normal: kbdNormal })
const ui = computed(() => recipe.value({ variant: props.variant, size: props.size, joined: !!props.joined }))
const radius = computed(() => props.radius && RADIUS_CLASS[props.radius])

/** Set after the first render, which has to be the same as the server's. */
const detected = shallowRef<KeyPlatform>('other')
onMounted(() => {
  detected.value = currentPlatform()
})

const caps = computed(() => splitKeys(props.keys ?? []).map((key) => {
  const { id, name, text, icon } = readKey(key, props.platform ?? detected.value)
  const label = (props.labels as Record<string, string> | undefined)?.[id]
  return {
    name: label ?? name,
    text: label ?? text ?? name,
    icon: props.icons
      ? icon
      : undefined,
  }
}))
</script>

<template>
  <!-- The keys stay in this order in a language that is read from the right. -->
  <kbd dir="ltr" :class="ui.root({ class: [props.joined && radius, props.ui?.root, props.class] })" :data-variant="props.variant">
    <kbd v-if="$slots.default" :class="ui.key({ class: [!props.joined && radius, props.ui?.key] })"><slot /></kbd>
    <template v-for="(cap, index) in caps" v-else :key="index">
      <span v-if="index && props.separator" aria-hidden="true" :class="ui.separator({ class: props.ui?.separator })">{{ props.separator }}</span>
      <!-- With an icon it is as wide as it is tall. -->
      <kbd :class="ui.key({ class: [cap.icon && 'px-0', !props.joined && radius, props.ui?.key] })">
        <MIcon v-if="cap.icon" :name="cap.icon" :class="ui.icon({ class: props.ui?.icon })" />
        <span v-else-if="cap.text !== cap.name" aria-hidden="true" :class="ui.text({ class: props.ui?.text })">{{ cap.text }}</span>
        <!-- The space keeps two names apart when they are read as one text. -->
        <span :class="ui.name({ class: [(cap.icon || cap.text !== cap.name) && 'sr-only', props.ui?.name] })">{{ index < caps.length - 1 ? `${cap.name} ` : cap.name }}</span>
      </kbd>
    </template>
  </kbd>
</template>
