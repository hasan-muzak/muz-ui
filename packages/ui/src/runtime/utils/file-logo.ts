/**
 * A drawing of what a file is, such as the TypeScript or Rust logo. The shape of an Iconify
 * icon, so `getIcon('vscode-icons:file-type-rust')` from `@iconify/vue` is one as it is.
 */
export interface FileLogo {
  /** The SVG's contents, without the `<svg>` around them. */
  body: string
  /** Where the drawing starts. @default 0 */
  left?: number
  /** @default 0 */
  top?: number
  /** @default 16 */
  width?: number
  /** @default 16 */
  height?: number
}

/** A file's name, with or without a path, to its logo. Nothing gives the plain sheet. */
export type FileLogoResolver = (name: string) => FileLogo | undefined

/** The `viewBox` of a logo. */
export function logoViewBox(logo: FileLogo): string {
  return `${logo.left ?? 0} ${logo.top ?? 0} ${logo.width ?? 16} ${logo.height ?? 16}`
}

/** `src/server/User.schema.ts` → `user.schema.ts`. */
export function baseName(name: string): string {
  return (name.split(/[\\/]/).pop() ?? '').toLowerCase()
}
