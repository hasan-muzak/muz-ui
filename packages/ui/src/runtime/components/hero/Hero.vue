<script setup lang="ts">
import type { ComponentDefaults } from '../../config'
import type { ShaderProps } from '../shader/shader'
import type { HeroProps } from './hero'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLink } from '../../internal/useLink'
import { highlightParts, useLandingLook } from '../../utils/landing'
import MIcon from '../icon/Icon.vue'
import MLandingSection from '../landing-section/LandingSection.vue'
import MProvider from '../provider/Provider.vue'
import MShader from '../shader/Shader.vue'
import { heroMaterial } from './hero.material'
import { heroNormal } from './hero.normal'

const _props = withDefaults(defineProps<HeroProps>(), {
  layout: 'centered',
  level: 1,
  mediaFrame: true,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Replaces the announcement pill. */
  announcement?: () => unknown
  /** Replaces the text of the title, so part of it can be coloured. The heading stays. */
  title?: () => unknown
  /** Replaces the description. */
  description?: () => unknown
  /** The calls to action. Buttons in it are `lg` unless they say otherwise. */
  actions?: () => unknown
  /** A field to start with, such as an email or an address to try. */
  form?: () => unknown
  /** A screenshot, a code block or a picture, in a box by the look (`media-frame`). */
  media?: () => unknown
  /** A row of logos at the end. */
  logos?: () => unknown
  /** Fills the band behind everything: a picture, a canvas or a shader. */
  visual?: () => unknown
}>()

const props = useDefaults(_props, 'MHero')
// The section it renders binds the setting on the root.
useMotionSetting(props)
const recipe = useThemeRecipe({ material: heroMaterial, normal: heroNormal })
const look = useLandingLook(() => props.look)

const overlap = computed(() => props.layout === 'overlap')
const minimal = computed(() => props.layout === 'minimal')
/** `contrast` is a dark band; in `overlap` only the upper part is. */
const bandScheme = computed(() => props.scheme ?? (look.value === 'contrast'
  ? 'dark'
  : undefined))
/** What `MShader` gets: a preset by name, or the app's own fragment and uniforms, over `shaderProps`. */
const shader = computed<ShaderProps | undefined>(() => {
  if (!props.shader)
    return undefined
  return typeof props.shader === 'string'
    ? { ...props.shaderProps, preset: props.shader }
    : { ...props.shaderProps, fragment: props.shader.fragment, uniforms: props.shader.uniforms ?? props.shaderProps?.uniforms }
})
/** A shader behind the text gets a fade towards the text by default; a visual of the app's own gets none. */
const scrim = computed(() => props.scrim ?? (shader.value
  ? 'fade'
  : 'none'))
const ui = computed(() => recipe.value({
  look: look.value,
  layout: props.layout,
  size: props.size ?? (minimal.value ? 'md' : 'lg'),
  mediaFrame: props.mediaFrame,
  scrim: scrim.value,
}))
const part = (name: keyof NonNullable<HeroProps['ui']>) => props.ui?.[name]
/** The band of `overlap` is drawn wider than the window and cut at its sides. */
const rootClass = computed(() => [
  overlap.value ? 'overflow-x-clip' : undefined,
  part('root'),
  ...[props.class].flat(),
])

const link = useLink({
  get to() {
    return props.announcementTo
  },
  get href() {
    return props.announcementHref
  },
})
const heading = computed(() => `h${props.level}`)
const titleParts = computed(() => highlightParts(props.title, props.highlight))
const hasCta = computed(() => !!(slots.actions || slots.form))
/** Calls to action on a landing page are a step larger than the app's controls, fields with them. */
const actionDefaults: ComponentDefaults = {
  MButton: { size: 'lg' },
  MTextField: { size: 'lg' },
}
</script>

<template>
  <MLandingSection
    :look="look"
    :pad="props.pad ?? (overlap ? 'none' : minimal ? 'sm' : 'lg')"
    :divider="props.divider"
    :mark="props.mark"
    :lines="props.lines"
    :guides="props.guides"
    :background="props.background ?? (look === 'soft' ? 'glow' : 'none')"
    :background-span="look === 'lined' || !($slots.visual || shader || look === 'soft') ? 'page' : 'full'"
    :scheme="overlap ? undefined : bandScheme"
    :color="props.color"
    :disable-animation="props.disableAnimation"
    :class="rootClass"
  >
    <template v-if="$slots.visual || shader" #background>
      <MShader v-if="shader" v-bind="shader" :disable-animation="props.disableAnimation" :class="ui.shader({ class: part('shader') })" />
      <slot name="visual" />
      <div v-if="scrim !== 'none'" :class="ui.scrim({ class: part('scrim') })" />
    </template>
    <div :class="ui.inner({ class: part('inner') })">
      <MProvider local :scheme="overlap ? bandScheme ?? 'dark' : undefined">
        <div :class="ui.text({ class: part('text') })">
          <div :class="ui.copy({ class: part('copy') })">
            <slot name="announcement">
              <component
                :is="link.is"
                v-if="props.announcement && link"
                v-bind="link.attrs"
                :class="ui.announcement({ class: part('announcement') })"
              >
                {{ props.announcement }}
                <MIcon name="arrow_forward" class="transition-transform motion-150 ease-standard group-hover:translate-x-0.5 rtl:-scale-x-100" />
              </component>
              <span v-else-if="props.announcement" :class="ui.announcement({ class: part('announcement') })">
                {{ props.announcement }}
              </span>
            </slot>
            <component :is="heading" v-if="$slots.title || props.title" :class="ui.title({ class: part('title') })">
              <slot name="title">
                <template v-if="titleParts">
                  {{ titleParts[0] }}<span :class="ui.highlight({ class: part('highlight') })">{{ titleParts[1] }}</span>{{ titleParts[2] }}
                </template>
                <template v-else>
                  {{ props.title }}
                </template>
              </slot>
            </component>
            <div v-if="$slots.description || props.description" :class="ui.description({ class: part('description') })">
              <slot name="description">
                {{ props.description }}
              </slot>
            </div>
          </div>
          <div v-if="hasCta" :class="ui.cta({ class: part('cta') })">
            <MProvider local :defaults="actionDefaults">
              <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
                <slot name="actions" />
              </div>
              <div v-if="$slots.form" :class="ui.form({ class: part('form') })">
                <slot name="form" />
              </div>
            </MProvider>
          </div>
        </div>
      </MProvider>
      <div v-if="$slots.media" :class="ui.media({ class: part('media') })">
        <slot name="media" />
      </div>
      <div v-if="$slots.logos" :class="ui.logos({ class: part('logos') })">
        <slot name="logos" />
      </div>
    </div>
  </MLandingSection>
</template>
