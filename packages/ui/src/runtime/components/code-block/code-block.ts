/** Named parts that accept extra classes through the `ui` prop. */
export interface CodeBlockSlots {
  root?: string
  header?: string
  filename?: string
  body?: string
  copy?: string
}

export interface CodeBlockProps {
  /** The source code to show. */
  code: string
  /** Grammar: `vue`, `html`, `css`, `js`, `ts`, `json`, `bash`, or any registered language. @default 'vue' */
  lang?: string
  /** Shown in a header bar above the code. */
  filename?: string
  /** Show a copy-to-clipboard button. @default true */
  copyable?: boolean
  /** Extra classes per part. */
  ui?: CodeBlockSlots
}
