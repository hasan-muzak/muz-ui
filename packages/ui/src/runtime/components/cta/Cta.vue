<script setup lang="ts">
import type { LandingLook } from '../../utils/landing'
import type { CtaAction, CtaPattern, CtaProps } from './cta'
import { computed, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import SubscribeForm from '../../internal/SubscribeForm.vue'
import { BAND_ROOT, useLandingBand, useLandingLook, useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import MButton from '../button/Button.vue'
import MProvider from '../provider/Provider.vue'
import { CTA_MESSAGES } from './cta'
import { ctaMaterial } from './cta.material'
import { ctaNormal } from './cta.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<CtaProps>(), {
  layout: 'centered',
  level: 2,
  inputType: 'email',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the title and description. */
  header?: () => unknown
  /** Replaces the buttons or the field. */
  actions?: () => unknown
  /** Beside the text in `split`: a picture, a code block, a panel with a figure. */
  aside?: () => unknown
  /** Behind everything, in place of `pattern`: a picture, a canvas, a shader. */
  pattern?: () => unknown
  /** Replaces the note. */
  note?: () => unknown
}>()

const props = useDefaults(_props, 'MCta')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
/** In a section that is a dark band, the band is the box: no fill or room of its own. */
const inBand = useLandingBand()
const recipe = useThemeRecipe({ material: ctaMaterial, normal: ctaNormal })
const t = computed(() => ({
  ...CTA_MESSAGES,
  ...props.messages,
}))
const noteId = useId()

const PATTERN: Record<LandingLook, CtaPattern> = {
  lined: 'dots',
  plain: 'none',
  cards: 'none',
  contrast: 'grid',
  soft: 'glow',
}
const ui = computed(() => recipe.value({
  look: look.value,
  layout: props.layout,
  pattern: props.pattern ?? PATTERN[look.value],
}))
/** The buttons are of the page's colour, as its other main buttons are; a dark band keeps its own. */
const buttonColor = computed(() => look.value !== 'contrast' && tone.value !== 'neutral'
  ? tone.value
  : undefined)
/** The look's buttons: pills when soft. */
const radius = computed(() => look.value === 'soft'
  ? 'full'
  : undefined)

function variant(index: number): 'filled' | 'outlined' | 'tonal' {
  if (index === 0)
    return 'filled'
  return look.value === 'soft'
    ? 'tonal'
    : 'outlined'
}
function press(action: CtaAction, event: MouseEvent): void {
  action.onClick?.(event)
}
</script>

<template>
  <MProvider local :scheme="look === 'contrast' ? 'dark' : undefined">
    <section
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], look === 'contrast' && inBand && BAND_ROOT, props.ui?.root, props.class] })"
      :data-mz-motion="motionAttr"
      :data-look="look"
      :data-layout="props.layout"
    >
      <div aria-hidden="true" :class="ui.pattern({ class: [$slots.pattern && 'block', props.ui?.pattern] })">
        <slot name="pattern" />
      </div>
      <div :class="ui.content({ class: props.ui?.content })">
        <div :class="ui.text({ class: props.ui?.text })">
          <slot name="header">
            <component :is="`h${props.level}`" v-if="props.title" :class="ui.title({ class: props.ui?.title })">
              {{ props.title }}
            </component>
            <p v-if="props.description" :class="ui.description({ class: props.ui?.description })">
              {{ props.description }}
            </p>
          </slot>
        </div>
        <div v-if="$slots.actions || props.actions?.length || props.input || props.note || $slots.note" :class="ui.form({ class: props.ui?.form })">
          <slot name="actions">
            <SubscribeForm
              v-if="props.input"
              :label="t.inputLabel"
              :submit-label="t.submit"
              :success="t.success"
              :error="t.error"
              :type="props.inputType"
              :placeholder="props.placeholder"
              :on-submit="props.onSubmit"
              :radius="radius"
              size="lg"
              :describedby="props.note ? noteId : undefined"
            />
            <div v-else-if="props.actions?.length" :class="ui.actions({ class: props.ui?.actions })">
              <MButton
                v-for="(action, index) in props.actions"
                :key="index"
                :variant="variant(index)"
                :color="buttonColor"
                size="lg"
                :to="action.to"
                :href="action.href"
                :icon="action.icon"
                :trailing-icon="action.trailingIcon"
                :radius="radius"
                @click="press(action, $event)"
              >
                {{ action.label }}
              </MButton>
            </div>
          </slot>
          <p v-if="props.note || $slots.note" :id="noteId" :class="ui.note({ class: props.ui?.note })">
            <slot name="note">
              {{ props.note }}
            </slot>
          </p>
        </div>
        <div v-if="$slots.aside && props.layout === 'split'" :class="ui.aside({ class: props.ui?.aside })">
          <slot name="aside" />
        </div>
      </div>
    </section>
  </MProvider>
</template>
