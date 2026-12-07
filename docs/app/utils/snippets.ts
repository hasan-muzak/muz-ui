/** Code for the guides, kept as files so the Markdown of a page can read them too. */
const sources = import.meta.glob<string>('../../snippets/**/*', { eager: true, query: '?raw', import: 'default' })

const LANGUAGES: Record<string, string> = {
  ts: 'ts',
  js: 'js',
  vue: 'vue',
  css: 'css',
  sh: 'sh',
  json: 'json',
  html: 'html',
}

/** `getSnippet('installation/nuxt.config.ts')` → `snippets/installation/nuxt.config.ts`. */
export function getSnippet(file: string): { code: string, lang: string } {
  const code = sources[`../../snippets/${file}`]
  if (code === undefined)
    throw new Error(`Unknown snippet "${file}". Expected docs/snippets/${file}`)
  return {
    code: code.trimEnd(),
    lang: LANGUAGES[file.split('.').pop()!] ?? 'text',
  }
}
