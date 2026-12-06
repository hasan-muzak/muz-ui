<script setup lang="ts">
import type { HighlightProps } from './highlight'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { matchParts } from '../../utils/search'
import { TONE_CLASS } from '../../utils/tone'
import { highlightMaterial } from './highlight.material'
import { highlightNormal } from './highlight.normal'

const _props = withDefaults(defineProps<HighlightProps>(), {
  color: 'warning',
})
const props = useDefaults(_props, 'MHighlight')
const recipe = useThemeRecipe({ material: highlightMaterial, normal: highlightNormal })
const ui = computed(() => recipe.value())
const parts = computed(() => matchParts(props.text, props.query ?? ''))
</script>

<template>
  <span :class="ui.root({ class: [props.color && TONE_CLASS[props.color], props.ui?.root, props.class] })"><template v-for="(part, index) in parts" :key="index"><mark v-if="part.isMatch" :class="ui.mark({ class: props.ui?.mark })">{{ part.text }}</mark><template v-else>{{ part.text }}</template></template></span>
</template>
