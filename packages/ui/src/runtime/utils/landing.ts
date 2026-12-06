import type { ComputedRef, InjectionKey } from 'vue'
import { computed, inject } from 'vue'

/** How a landing page looks. One frame sets it for every block inside; a block's own `look` wins. */
export type LandingLook = 'lined' | 'plain' | 'cards' | 'contrast' | 'soft'

export const LANDING_LOOK: InjectionKey<ComputedRef<LandingLook>> = Symbol('mz-landing-look')

/** The look of a block: its own, else that of the frame it is in, else `lined`. */
export function useLandingLook(own: () => LandingLook | undefined): ComputedRef<LandingLook> {
  const outer = inject(LANDING_LOOK, undefined)
  return computed(() => own() ?? outer?.value ?? 'lined')
}
