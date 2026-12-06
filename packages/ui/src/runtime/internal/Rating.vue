<script setup lang="ts">
import { computed } from 'vue'
import MIcon from '../components/icon/Icon.vue'

/**
 * Stars for a score, as one picture with its name ("4.5 out of 5"), so a screen reader says the
 * number and not five icons. Halves are rounded to the nearest half.
 */
const props = withDefaults(defineProps<{
  value: number
  max?: number
  /** What a screen reader says. @default '{value} out of {max}' */
  label?: string
}>(), { max: 5 })

const stars = computed(() => {
  const half = Math.round(props.value * 2) / 2
  return Array.from({ length: props.max }, (_, i) => half >= i + 1
    ? 'full'
    : half > i
      ? 'half'
      : 'empty')
})
const name = computed(() => (props.label ?? '{value} out of {max}')
  .replace('{value}', String(props.value))
  .replace('{max}', String(props.max)))
</script>

<template>
  <span role="img" :aria-label="name" class="inline-flex items-center gap-0.5 text-tone [--mz-icon-size:1rem]" data-mz-rating>
    <MIcon
      v-for="(star, i) in stars"
      :key="i"
      :name="star === 'half' ? 'star_half' : 'star'"
      :fill="star !== 'empty'"
      :class="star === 'empty' ? 'opacity-35' : undefined"
    />
  </span>
</template>
