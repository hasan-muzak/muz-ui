import type { KeyName, KeyPlatform } from '../../utils/keys'
import type { Radius } from '../../utils/radius'
import type { ClassValue } from '../../utils/tv'

export type KbdVariant = 'tonal' | 'outlined' | 'text'
export type KbdSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Named parts that accept extra classes through the `ui` prop. */
export interface KbdSlots {
  /** Around all the keys. `class` goes here too. */
  root?: string
  /** One key. */
  key?: string
  /** The icon of a key that has one, such as the arrows. */
  icon?: string
  /** Between two keys, such as `+`. */
  separator?: string
  /** A symbol that stands for the key, such as ⌘. */
  text?: string
  /** The key's name: what is shown when there is no symbol, else only read out. */
  name?: string
}

export interface KbdProps {
  /** One key or more: `enter`, `shift+tab`, or a list. `mod` is ⌘ on a Mac and Ctrl elsewhere. */
  keys?: string | string[]
  /** All of them take the colour of the text around them. @default 'tonal' */
  variant?: KbdVariant
  /** `xs` 14px, `sm` 16px, `md` 20px, `lg` 24px, `xl` 28px tall. @default 'md' */
  size?: KbdSize
  /** All keys on one, in place of one each. */
  joined?: boolean
  /** Text between the keys, such as `+`. */
  separator?: string
  /** Icons for the keys that have one, such as Enter and Shift. Otherwise their names. @default true */
  icons?: boolean
  /** Whose keyboard it is. Without it that of the visitor, which the server does not know: it sends `other`. */
  platform?: KeyPlatform
  /** Names of keys in another language: `{ control: 'Strg' }`. Also read for those with an icon. */
  labels?: Partial<Record<KeyName, string>>
  /** Corner size, from the theme's shape scale. The theme decides when not set. Always square in `sharp` mode. */
  radius?: Radius
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: KbdSlots
}
