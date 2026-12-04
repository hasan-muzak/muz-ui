<script setup lang="ts">
import { useId } from 'vue'
import MIcon from '../components/icon/Icon.vue'
import MRipple from '../components/ripple/Ripple.vue'
import Spinner from './Spinner.vue'

/** The button that takes a tag or chip away. Not exported. */
const { label, labelId, disabled, loading, still } = defineProps<{
  /** What it does, read before the text of the tag. */
  label: string
  labelId: string
  disabled?: boolean
  /** Keeps focus, so that it can move on when the tag has gone. */
  loading?: boolean
  still?: boolean
}>()
const emit = defineEmits<{ remove: [] }>()
const id = useId()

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
    :aria-label="label"
    :aria-labelledby="`${id} ${labelId}`"
    :aria-disabled="loading ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    :disabled="disabled"
    :data-disabled="disabled || loading ? '' : undefined"
    @click.stop="onClick"
  >
    <MRipple />
    <Spinner v-if="loading" :still="still" class="relative" />
    <MIcon v-else name="close" class="relative" />
  </button>
</template>
