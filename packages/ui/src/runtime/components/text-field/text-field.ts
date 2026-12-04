import type { TextProps } from '../field/field'

/** What is filled in. It decides the keyboard on a phone, what the browser checks and offers, and some of the buttons. */
export type TextFieldType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'

export interface TextFieldProps extends TextProps {
  /** `password` hides the text and has a button to show it, `search` has an icon and a button to empty it. @default 'text' */
  type?: TextFieldType
  /** Text before what is filled in, such as `https://`. Not part of the value. */
  prefix?: string
  /** Text after what is filled in, such as `.com`. Not part of the value. */
  suffix?: string
  /** With `type="password"`: the button that shows the text. @default true */
  revealable?: boolean
  /** Accessible name of that button. @default 'Show password' */
  revealLabel?: string
}
