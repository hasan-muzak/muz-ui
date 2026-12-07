<script setup lang="ts">
import type { RippleSlots } from '../components/ripple/ripple'
import type { RemoveButtonSlots } from './remove-button'
import type { SpinnerSlots } from './spinner'
import { computed, useId } from 'vue'
import MIcon from '../components/icon/Icon.vue'
import MRipple from '../components/ripple/Ripple.vue'
import { tv } from '../utils/tv'
import { forwardUi } from '../utils/ui'
import Spinner from './Spinner.vue'

/** The button that takes a tag or chip away. Not exported. */
const { label, labelId, disabled, loading, still, ui } = defineProps<{
  /** What it does, read before the text of the tag. */
  label: string
  labelId: string
  disabled?: boolean
  /** Keeps focus, so that it can move on when the tag has gone. */
  loading?: boolean
  still?: boolean
  /** Extra classes per part. Its root takes the parent's `class`. */
  ui?: RemoveButtonSlots
}>()
const emit = defineEmits<{ remove: [] }>()
const id = useId()
const recipe = tv({
  slots: {
    root: '',
    icon: 'relative',
  },
})()
const rippleUi = computed(() => forwardUi<RippleSlots>(ui, 'ripple'))
const spinnerUi = computed(() => ({
  ...forwardUi<SpinnerSlots>(ui, 'spinner'),
  root: undefined,
}))

function onClick(): void {
  if (!loading)
    emit('remove')
}
</script>

<template>
  <button
    :id="id"
    type="button"
    data-mz-remove
    :class="recipe.root({ class: ui?.root })"
    :aria-label="label"
    :aria-labelledby="`${id} ${labelId}`"
    :aria-disabled="loading ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    :disabled="disabled"
    :data-disabled="disabled || loading ? '' : undefined"
    @click.stop="onClick"
  >
    <MRipple :ui="rippleUi" />
    <Spinner v-if="loading" :still="still" :class="recipe.icon({ class: [ui?.icon, ui?.spinner] })" :ui="spinnerUi" />
    <MIcon v-else name="close" :class="recipe.icon({ class: ui?.icon })" />
  </button>
</template>
