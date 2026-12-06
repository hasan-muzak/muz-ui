import type { ComputedRef, InjectionKey } from 'vue'
import type { AccentFamily } from '../color/roles'
import type { LabelColor } from './tone'
import { computed, inject, provide } from 'vue'

/** How a landing page looks. One frame sets it for every block inside; a block's own `look` wins. */
export type LandingLook = 'lined' | 'plain' | 'cards' | 'contrast' | 'soft'

export const LANDING_LOOK: InjectionKey<ComputedRef<LandingLook>> = Symbol('mz-landing-look')

/** The look of a block: its own, else that of the frame it is in, else `lined`. */
export function useLandingLook(own: () => LandingLook | undefined): ComputedRef<LandingLook> {
  const outer = inject(LANDING_LOOK, undefined)
  return computed(() => own() ?? outer?.value ?? 'lined')
}

/**
 * The accent a frame or section was given, for the blocks inside. `undefined` when none was
 * given anywhere around, so a block falls back to its look's own.
 */
export const LANDING_TONE: InjectionKey<ComputedRef<AccentFamily | undefined>> = Symbol('mz-landing-tone')

/**
 * The accent of a look when nobody chose one: `tertiary` in `soft`, whose tints of the
 * near-black default `primary` would be grey, `primary` in the others. A page whose `primary`
 * is a colour sets `color="primary"` on its frame.
 */
export function lookTone(look: LandingLook): AccentFamily {
  return look === 'soft'
    ? 'tertiary'
    : 'primary'
}

/**
 * The accent of a landing block: its own `color`, else the one given to the frame or section
 * around it, else its look's (`lookTone`). So one `color` on the frame tints every block, and a
 * block alone is never grey in `soft`.
 */
export function useLandingTone<C extends LabelColor>(
  color: () => C | undefined,
  look?: ComputedRef<LandingLook>,
): ComputedRef<C | AccentFamily> {
  const around = inject(LANDING_TONE, undefined)
  const outerLook = inject(LANDING_LOOK, undefined)
  return computed(() => color() ?? around?.value ?? lookTone(look?.value ?? outerLook?.value ?? 'lined'))
}

/** Gives the blocks inside a frame or section its `color`, or the one around it. */
export function provideLandingTone(color: () => AccentFamily | undefined): void {
  const around = inject(LANDING_TONE, undefined)
  provide(LANDING_TONE, computed(() => color() ?? around?.value))
}

/**
 * Provided by a section: whether it is a band of its own scheme (`scheme`, or `band` in
 * `contrast`). A block in one draws no box of its own: the band is its box, across the window.
 */
export const LANDING_BAND: InjectionKey<ComputedRef<boolean>> = Symbol('mz-landing-band')

/** Whether a block is in a section that is a band of its own scheme. */
export function useLandingBand(): ComputedRef<boolean> {
  const band = inject(LANDING_BAND, undefined)
  return computed(() => band?.value ?? false)
}

/** What a block that is a dark box in `contrast` leaves off in a band: its fill and the room around it. */
export const BAND_ROOT = 'bg-transparent p-0 @2xl:p-0'

/**
 * A title cut around the words to set in the tone: what is before them, the words as the
 * title has them, and what is after. Nothing when the title does not have them, so a
 * `highlight` left over from another title draws nothing odd.
 */
export function highlightParts(title: string | undefined, highlight: string | undefined): [string, string, string] | undefined {
  if (!title || !highlight)
    return undefined
  const at = title.toLowerCase().indexOf(highlight.toLowerCase())
  return at < 0
    ? undefined
    : [
        title.slice(0, at),
        title.slice(at, at + highlight.length),
        title.slice(at + highlight.length),
      ]
}
