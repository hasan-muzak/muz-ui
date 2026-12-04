import type { ComputedRef } from 'vue'
import { computed } from 'vue'
import { useMuzContext } from './useMuz'

export interface MotionSetting {
  /** Animations are off here: by the component's own prop, else by the nearest provider or the app. */
  animationDisabled: ComputedRef<boolean>
  /**
   * Bind as `data-mz-motion` on the component's root. It switches every
   * `motion-*` duration inside, so CSS transitions need nothing else. Only set
   * when the component has its own opinion; otherwise the value is inherited.
   */
  motionAttr: ComputedRef<'none' | 'full' | undefined>
}

/** Resolve a component's `disableAnimation` prop. Pass the props from `useDefaults()`. */
export function useMotionSetting(props: { disableAnimation?: boolean }): MotionSetting {
  const { disableAnimation } = useMuzContext()
  return {
    animationDisabled: computed(() => props.disableAnimation ?? disableAnimation.value),
    motionAttr: computed(() => {
      if (props.disableAnimation === undefined)
        return undefined
      return props.disableAnimation
        ? 'none'
        : 'full'
    }),
  }
}
