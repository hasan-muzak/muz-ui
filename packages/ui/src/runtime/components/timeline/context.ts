import type { ComputedRef, InjectionKey } from 'vue'
import type { TimelineItemSlots, TimelineLookProps, TimelineProps } from './timeline'

/** What an event learns from its timeline. */
export interface TimelineContext {
  look: ComputedRef<TimelineLookProps & Pick<TimelineProps, 'orientation' | 'side' | 'align' | 'size' | 'extend'>>
  /** The parts of every event, from the timeline's `item…` keys. */
  ui?: ComputedRef<TimelineItemSlots | undefined>
}
export const TIMELINE: InjectionKey<TimelineContext> = Symbol('muz.timeline')
