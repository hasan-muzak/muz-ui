/**
 * A `size` prop as CSS. A number is pixels at the usual root size, written in `rem`,
 * so it grows with the text when a reader or the app makes the root larger. A string
 * is any length and stays as it is.
 */
export function toLength(value: number | string | undefined): string | undefined {
  return typeof value === 'number'
    ? `${value / 16}rem`
    : value
}
