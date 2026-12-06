import type { LandingBlockProps } from '../../internal/landing'

/** `centered` text and buttons in the middle, `split` beside the `aside` slot, `inline` the text at the start and the buttons at the end of one row. */
export type CtaLayout = 'centered' | 'split' | 'inline'

/** What is behind the band: dots, lines of a grid, a glow of the colour, or nothing. The `pattern` slot takes anything else. */
export type CtaPattern = 'dots' | 'grid' | 'glow' | 'none'

/** A button of the band. The first is filled, the others are quieter. */
export interface CtaAction {
  label: string
  /** A route of the app. */
  to?: string | object
  /** An address outside the app. */
  href?: string
  icon?: string
  trailingIcon?: string
  /** Called on a press, when the action is not a link. */
  onClick?: (event: MouseEvent) => void
}

/** Every text of the field, for other languages. */
export interface CtaMessages {
  /** Label of the field. */
  inputLabel: string
  submit: string
  /** Shown after `onSubmit` is done without a text of its own. */
  success: string
  /** Shown when `onSubmit` throws. */
  error: string
}

export const CTA_MESSAGES: CtaMessages = {
  inputLabel: 'Work email',
  submit: 'Get started',
  success: 'Thanks. We will be in touch.',
  error: 'That did not work. Please try again.',
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface CtaSlots {
  root?: string
  pattern?: string
  content?: string
  text?: string
  title?: string
  description?: string
  actions?: string
  form?: string
  note?: string
  aside?: string
}

export interface CtaProps extends LandingBlockProps {
  /** @default 'centered' */
  layout?: CtaLayout
  /** Buttons: the first is the main one. */
  actions?: CtaAction[]
  /** A field and a button instead of buttons, such as for an email. The block calls `onSubmit` with what was typed. */
  input?: boolean
  /** Type of the field. @default 'email' */
  inputType?: 'email' | 'text' | 'url'
  placeholder?: string
  /**
   * Called with what was typed. The button is busy until a promise is done. Return a text to
   * show it instead of the thank you, throw to show the error.
   */
  onSubmit?: (value: string) => unknown
  /** A small line below the buttons: "No credit card needed". */
  note?: string
  /** What is behind the band. Each look has its own when not set. */
  pattern?: CtaPattern
  /** Every text, over the English ones. */
  messages?: Partial<CtaMessages>
  /** Extra classes per part. */
  ui?: CtaSlots
}
