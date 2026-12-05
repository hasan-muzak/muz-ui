<script setup lang="ts">
import type { CodeBlockProps } from './code-block'
import { computed } from 'vue'
import { highlight } from '../../code/highlighter'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import MCopyButton from '../copy-button/CopyButton.vue'
import { codeBlockMaterial } from './code-block.material'
import { codeBlockNormal } from './code-block.normal'

const _props = withDefaults(defineProps<CodeBlockProps>(), {
  lang: 'vue',
  copyable: true,
  bordered: undefined,
  disableAnimation: undefined,
})
const props = useDefaults(_props, 'MCodeBlock')
const { motionAttr } = useMotionSetting(props)

const recipe = useThemeRecipe({ material: codeBlockMaterial, normal: codeBlockNormal })
const ui = computed(() => recipe.value())

// Synchronous, so the server and the client render the same markup.
const html = computed(() => highlight(props.code, props.lang))
</script>

<template>
  <div :class="ui.root({ class: [props.radius && RADIUS_CLASS[props.radius], surfaceClass(props), props.ui?.root, props.class] })" :data-lang="props.lang" :data-mz-motion="motionAttr">
    <div v-if="props.filename" :class="ui.header({ class: props.ui?.header })">
      <span :class="ui.filename({ class: props.ui?.filename })">{{ props.filename }}</span>
    </div>
    <div :class="ui.body({ class: props.ui?.body })">
      <!-- eslint-disable-next-line vue/no-v-html -- output of the highlighter, which escapes the source -->
      <div v-html="html" />
      <MCopyButton
        v-if="props.copyable"
        :value="props.code"
        label="Copy code"
        variant="tonal"
        :tooltip="false"
        :disable-animation="props.disableAnimation"
        :ui="{ button: 'bg-surface-container-highest text-on-surface' }"
        :class="ui.copy({ class: props.ui?.copy })"
      />
    </div>
  </div>
</template>
