<script setup lang="ts">
import { computed } from 'vue'
import { toLength } from '../utils/length'

/**
 * A row (or column) that moves forever: two copies of the slot on one track, which moves by
 * one copy and starts again, so the loop has no seam. The copy is hidden from screen readers
 * and inert, so its links are not reached twice. Pauses under the pointer and while focus is
 * inside. `still`, and the reader's wish for less motion (in CSS, so before hydration too),
 * make it one still, wrapped row.
 */
const props = withDefaults(defineProps<{
  vertical?: boolean
  /** Moves the other way: to the end, or down. */
  reverse?: boolean
  /** Seconds for one copy to pass. */
  duration?: number
  gap?: number | string
  /** Fade out at both ends. */
  fade?: boolean
  still?: boolean
  pauseOnHover?: boolean
  /** Classes of each copy, where the items are. */
  copyClass?: string
}>(), {
  duration: 40,
  gap: 48,
  fade: true,
  pauseOnHover: true,
})

const style = computed(() => ({
  '--mz-marquee-duration': `${props.duration}s`,
  '--mz-marquee-gap': toLength(props.gap),
}))
</script>

<template>
  <div
    class="group/marquee relative flex min-w-0 overflow-clip" :class="[
      props.vertical ? 'h-full flex-col' : 'flex-row',
      props.fade && !props.still && (props.vertical
        ? 'mask-y-from-85% mask-y-to-100% motion-reduce:mask-none'
        : 'mask-x-from-85% mask-x-to-100% motion-reduce:mask-none'),
    ]"
    :style="style"
    data-mz-marquee
    :data-still="props.still ? '' : undefined"
  >
    <div
      v-if="props.still"
      class="flex min-w-0 flex-wrap gap-(--mz-marquee-gap)" :class="[props.vertical ? 'flex-col' : 'items-center justify-center', props.copyClass]"
    >
      <slot />
    </div>
    <div
      v-else
      class="flex shrink-0 motion-reduce:w-full motion-reduce:animate-none" :class="[
        props.vertical ? 'h-max flex-col animate-marquee-y' : 'w-max animate-marquee-x rtl:[--mz-marquee-sign:-1]',
        props.reverse && '[animation-direction:reverse]',
        props.pauseOnHover && 'group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]',
      ]"
    >
      <div
        class="flex shrink-0 gap-(--mz-marquee-gap)" :class="[
          props.vertical ? 'flex-col pb-(--mz-marquee-gap) motion-reduce:pb-0' : 'items-center pe-(--mz-marquee-gap) motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pe-0',
          props.copyClass,
        ]"
      >
        <slot />
      </div>
      <div
        aria-hidden="true"
        inert
        class="flex shrink-0 gap-(--mz-marquee-gap) motion-reduce:hidden" :class="[
          props.vertical ? 'flex-col pb-(--mz-marquee-gap)' : 'items-center pe-(--mz-marquee-gap)',
          props.copyClass,
        ]"
      >
        <slot />
      </div>
    </div>
  </div>
</template>
