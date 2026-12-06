import type { AccentFamily } from '../../color/roles'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

export type StepValue = string | number
export type StepState = 'complete' | 'active' | 'upcoming' | 'error'
export type StepperVariant = 'line' | 'arrow' | 'tonal'
export type StepperSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type StepperOrientation = 'horizontal' | 'vertical'
export type StepperMount = 'active' | 'visited' | 'all'

/** Named parts that accept extra classes through the `ui` prop. */
export interface StepperSlots {
  root?: string
  list?: string
  /** A step with the line to the next one. */
  item?: string
  /** The button, or the same without one. */
  step?: string
  /** The circle with the number. */
  indicator?: string
  text?: string
  label?: string
  description?: string
  /** The line or arrow to the next step. */
  connector?: string
  panel?: string
}

/** One step. Extra fields are passed on to the slots. */
export interface StepData {
  /** What it stands for in `v-model`. Its place in the list, from 0, when not set. */
  value?: StepValue
  label?: string
  /** Smaller text below, such as `Optional`. */
  description?: string
  /** Material Symbols name in place of the number. */
  icon?: string
  /** Text of its panel. Use the `panel` slot for markup. */
  content?: string
  /** Whether it is done. The steps before the furthest one that was reached are, when not set. */
  complete?: boolean
  /** Something is wrong in it. A text takes the place of the description. */
  error?: boolean | string
  /** Shows a spinner in place of the number. */
  loading?: boolean
  disabled?: boolean
  [key: string]: unknown
}

/** What the `panel` slot receives. */
export interface StepPanelScope {
  step: StepData
  index: number
  /** Opens the next step. After the last one it sends `finish`. */
  next: () => void
  previous: () => void
  isFirst: boolean
  isLast: boolean
}

export interface StepperProps {
  /** The steps, in order. */
  steps?: StepData[]
  /** `line` joins the circles, `arrow` puts an arrow between the steps, and `tonal` puts each in a box. @default 'line' */
  variant?: StepperVariant
  /** In a vertical `line` the panel is below its step, and beside the steps in the others. @default 'horizontal' */
  orientation?: StepperOrientation
  /** Put the text below the circles. For a horizontal `line`. */
  stacked?: boolean
  /** A step can only be opened once those before it are done. */
  linear?: boolean
  /** The steps cannot be pressed. They only show how far it is. */
  readonly?: boolean
  /** Accent family of the current step. @default 'primary' */
  color?: AccentFamily
  /** Accent family of the steps that are done, such as `success`. The same as `color` when not set. */
  completeColor?: AccentFamily
  /** `xs`, `sm`, `md`, `lg` and `xl` have circles of 16, 20, 24, 36 and 44px. @default 'md' */
  size?: StepperSize
  /** Which panels are in the page: those that have been opened, so that what was filled in stays, only the open one, or all. @default 'visited' */
  mount?: StepperMount
  /** Read after the text of a step that is done. @default 'Completed' */
  completeLabel?: string
  /** Read after the text of a step with an error. @default 'Error' */
  errorLabel?: string
  /** Corner size of the circles, and of the boxes in `tonal`. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: StepperSlots
}
