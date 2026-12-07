export type Option = string | number | boolean

/** How the playground edits a prop. Derived from its TypeScript type. */
export type Control
  = | { kind: 'select', options: Option[] }
    /** On or off. A boolean that can also be left to the theme or provider is a `select`. */
    | { kind: 'boolean' }
    /** `numeric`: the prop also takes a number, so digits are passed as one. */
    | { kind: 'text', numeric?: boolean }
    | { kind: 'number', min?: number, max?: number, step?: number }
    /** Values that cannot be typed into a field, such as lists, by name. Only set by hand. */
    | { kind: 'choice', options: { label: string, value: unknown }[] }
    | { kind: 'none' }

export interface PropMeta {
  name: string
  /** Display type, with aliases expanded to their literal union. */
  type: string
  required: boolean
  default?: string
  description: string
  control: Control
}

export interface SlotMeta {
  name: string
  description: string
}

export interface EventMeta {
  name: string
  type: string
  description: string
}

export interface ComponentMeta {
  /** Tag name, e.g. `MButton`. */
  name: string
  /** Path inside the package, e.g. `components/button/Button.vue`. */
  file: string
  /** Package entry it is exported from, e.g. `@badelellc/ui`. */
  from: string
  props: PropMeta[]
  slots: SlotMeta[]
  events: EventMeta[]
  /** Keys of the `ui` prop: the parts that accept extra classes. */
  parts: string[]
}
