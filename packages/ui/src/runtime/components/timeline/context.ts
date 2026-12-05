import type { ComputedRef, InjectionKey } from 'vue'
import type { TimelineLookProps, TimelineProps } from './timeline'

/** What an event learns from its timeline. */
export interface TimelineContext {
  look: ComputedRef<TimelineLookProps & Pick<TimelineProps, 'orientation' | 'side' | 'align' | 'size' | 'extend'>>
}
export const TIMELINE: InjectionKey<TimelineContext> = Symbol('muz.timeline')
