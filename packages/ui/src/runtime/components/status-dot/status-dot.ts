import type { LabelColor } from '../../utils/tone'
import type { ClassValue } from '../../utils/tv'

/** The states a service or a check can be in. `MStatusDot` and `MStatusTracker` colour them the same. */
export type StatusName = 'operational' | 'degraded' | 'down' | 'maintenance' | 'unknown'
export type StatusDotSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** The colour of each state. */
export const STATUS_COLOR: Record<StatusName, LabelColor> = {
  operational: 'success',
  degraded: 'warning',
  down: 'error',
  maintenance: 'info',
  unknown: 'neutral',
}

/** What each state is called, for screen readers and tooltips when nothing else is given. */
export const STATUS_TEXT: Record<StatusName, string> = {
  operational: 'Operational',
  degraded: 'Degraded',
  down: 'Down',
  maintenance: 'Maintenance',
  unknown: 'No data',
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface StatusDotSlots {
  /** Around the dot and the label. `class` goes here too. */
  root?: string
  /** Holds the dot and its pulse, one on the other. */
  indicator?: string
  /** The coloured dot. */
  dot?: string
  /** The ring that spreads from the dot, with `pulse`. */
  pulse?: string
  /** The visible text beside the dot. */
  label?: string
}

export interface StatusDotProps {
  /** The state, which sets the colour and the text screen readers hear. @default 'operational' */
  status?: StatusName
  /** Any accent family in place of the status's colour. */
  color?: LabelColor
  /** Text beside the dot. Use the default slot for markup. Without either, screen readers hear the status's name. */
  label?: string
  /** A ring spreads from the dot, again and again, for something live. Not shown with animations off or reduced motion. */
  pulse?: boolean
  /** `xs` 6px, `sm` 8px, `md` 10px, `lg` 12px, `xl` 14px dot. The label is 12px at `xs`, 16px at `xl`, 14px between. @default 'md' */
  size?: StatusDotSize
  /** Turn animations off (or back on with `false`) for this component. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: StatusDotSlots
}
