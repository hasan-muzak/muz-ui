/**
 * The `ui` prop reaches every part of a component, also the parts of the components it is made
 * of. Those come under a prefix, flat, as Nuxt UI does: in `MSidebar`, `rail` is the rail's
 * root, `railItem` its items and `railItemIcon` their icons. A component passes them on with
 * `forwardUi`, and its slots type lists them with `PrefixedSlots`.
 */

/** Extra classes per part. */
export type UiClasses = Record<string, string | undefined>

/**
 * The `ui` keys of a child under a prefix: its `root` is the prefix itself, and any other part
 * the prefix followed by the part's name, capitalised (`icon` → `railIcon`).
 */
export type PrefixedSlots<P extends string, S> = {
  [K in keyof S & string as K extends 'root' ? P : `${P}${Capitalize<K>}`]?: string
}

/**
 * Two `ui` objects as one: per part, the classes of `outer` (from a list, for every row) and
 * then those of `own` (the row's), so the row's win a conflict when the recipe merges them.
 */
export function mergeUi<S extends object>(outer: S | undefined, own: S | undefined): S | undefined {
  if (!outer)
    return own
  if (!own)
    return outer
  const out: UiClasses = { ...(outer as UiClasses) }
  for (const [key, value] of Object.entries(own as UiClasses)) {
    if (value) {
      out[key] = out[key]
        ? `${out[key]} ${value}`
        : value
    }
  }
  return out as S
}

/**
 * The `ui` of a child, out of a parent's: `prefix` becomes the child's `root`, and
 * `<prefix><Part>` its `part`. `undefined` when nothing is for it, so the child keeps its own.
 */
export function forwardUi<S extends object = UiClasses>(ui: object | undefined, prefix: string): S | undefined {
  if (!ui)
    return undefined
  let out: UiClasses | undefined
  for (const [key, value] of Object.entries(ui as UiClasses)) {
    if (!value || !key.startsWith(prefix))
      continue
    const rest = key.slice(prefix.length)
    if (rest === '')
      (out ??= {}).root = value
    else if (rest[0] !== rest[0]!.toLowerCase())
      (out ??= {})[rest[0]!.toLowerCase() + rest.slice(1)] = value
  }
  return out as S | undefined
}
