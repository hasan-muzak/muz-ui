import type { FileLogo } from '../utils/file-logo'
import { baseName } from '../utils/file-logo'
import { BY_EXTENSION, BY_NAME, BY_PREFIX, LOGOS } from './file-logos.data'

/**
 * The logo of a file by its name: `main.ts` → TypeScript, `Cargo.toml` → Rust, `Dockerfile` →
 * Docker. Some 80 kinds, from Material Icon Theme. Nothing for a kind it does not know.
 *
 *   createMuz({ defaults: { MFileIcon: { logos: fileLogo } } })
 */
export function fileLogo(name: string): FileLogo | undefined {
  const base = baseName(name)
  const id = BY_NAME[base]
    ?? Object.entries(BY_PREFIX).find(([prefix]) => base.startsWith(prefix))?.[1]
    ?? extensionsOf(base).map(extension => BY_EXTENSION[extension]).find(Boolean)
  return id
    ? LOGOS[id]
    : undefined
}

/** `user.schema.d.ts` → `schema.d.ts`, `d.ts`, `ts`: the longest first. A leading dot is part of the name. */
function extensionsOf(base: string): string[] {
  const parts = base.split('.')
  return parts.slice(1).map((_, index) => parts.slice(index + 1).join('.')).filter(Boolean)
}

/** Extensions whose grammar has another name. Every other extension is its own. */
const GRAMMAR: Record<string, string> = {
  rs: 'rust',
  py: 'python',
  rb: 'ruby',
  kt: 'kotlin',
  cs: 'csharp',
  hs: 'haskell',
  ex: 'elixir',
  exs: 'elixir',
  jl: 'julia',
  tf: 'terraform',
  sol: 'solidity',
  yml: 'yaml',
  htm: 'html',
  h: 'c',
  hpp: 'cpp',
  gql: 'graphql',
  ps1: 'powershell',
  txt: 'text',
  dockerfile: 'docker',
}

/**
 * The grammar of a file by its name: `main.ts` → `ts`, `lib.rs` → `rust`, `Dockerfile` →
 * `docker`. A grammar that is not registered shows the code plain.
 */
export function languageOf(name: string): string {
  const base = baseName(name)
  const dot = base.lastIndexOf('.')
  const extension = dot > 0
    ? base.slice(dot + 1)
    : base.startsWith('dockerfile')
      ? 'dockerfile'
      : 'text'
  return GRAMMAR[extension] ?? extension
}
