/**
 * Writes the default colour tokens of each theme to `src/runtime/css/tokens/`.
 * Run with `pnpm gen:tokens` after changing the generator or a default seed.
 * A test fails if the committed files drift from the generator output.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defaultColorCss } from '../src/color/default-css'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../src/runtime/css/tokens')
mkdirSync(root, { recursive: true })

for (const theme of ['material', 'normal'] as const) {
  const file = resolve(root, `${theme}.colors.css`)
  writeFileSync(file, defaultColorCss(theme))
  console.log(`wrote ${file}`)
}
