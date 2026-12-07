<script setup lang="ts">
import type { FileIconProps, FileIconSlots } from './file-icon'
import { computed } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { extensionOf, KIND_COLOR, kindOf } from '../../utils/file'
import { TONE_CLASS } from '../../utils/tone'
import { fileIconMaterial } from './file-icon.material'
import { fileIconNormal } from './file-icon.normal'

const _props = withDefaults(defineProps<FileIconProps>(), { size: 'md' })
const props = useDefaults(_props, 'MFileIcon')
const recipe = useThemeRecipe({ material: fileIconMaterial, normal: fileIconNormal })
const ui = computed(() => recipe.value({ size: props.size }))
const part = (name: keyof FileIconSlots): string | undefined => props.ui?.[name]

const format = computed(() => (props.format ?? extensionOf(props.name ?? '')).slice(0, 4).toUpperCase())
const color = computed(() => props.color ?? KIND_COLOR[kindOf(props.name ?? `x.${props.format ?? ''}`)])
</script>

<template>
  <span aria-hidden="true" dir="ltr" :class="ui.root({ class: [TONE_CLASS[color], part('root'), props.class] })">
    <svg viewBox="0 0 40 40" :class="ui.paper({ class: part('paper') })">
      <path d="M10 2.75h14.5l10 10v22a2.5 2.5 0 0 1-2.5 2.5H10a2.5 2.5 0 0 1-2.5-2.5V5.25a2.5 2.5 0 0 1 2.5-2.5Z" />
      <path fill="none" d="M24.5 2.75v7.5a2.5 2.5 0 0 0 2.5 2.5h7.5" />
    </svg>
    <span v-if="format" :class="ui.format({ class: part('format') })">{{ format }}</span>
  </span>
</template>
