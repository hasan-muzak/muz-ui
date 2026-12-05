import type { HighlighterCore, LanguageRegistration } from 'shiki/core'
import { createHighlighterCoreSync } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import css from 'shiki/langs/css.mjs'
import html from 'shiki/langs/html.mjs'
import javascript from 'shiki/langs/javascript.mjs'
import json from 'shiki/langs/json.mjs'
import shellscript from 'shiki/langs/shellscript.mjs'
import typescript from 'shiki/langs/typescript.mjs'
import vueHtml from 'shiki/langs/vue-html.mjs'
import vue from 'shiki/langs/vue.mjs'
import darkPlus from 'shiki/themes/dark-plus.mjs'
import lightPlus from 'shiki/themes/light-plus.mjs'

/**
 * VS Code's Light+ and Dark+, the user's choice: one pass writes both colours of every token
 * as custom properties, and css/index.css picks one with `light-dark()`, so a scheme changes
 * without a re-render and the server's markup is the browser's. Dark+ is made for a neutral
 * grey, as our palette is. The block's background stays ours.
 */
const THEMES = { light: lightPlus, dark: darkPlus }

let instance: HighlighterCore | undefined

/**
 * The highlighter is synchronous on purpose: server render and hydration
 * produce identical markup without Suspense or payload transfer. It is created
 * on first use and holds no per-request state.
 */
function highlighter(): HighlighterCore {
  instance ??= createHighlighterCoreSync({
    themes: [THEMES.light, THEMES.dark],
    langs: [
      vue,
      vueHtml,
      html,
      css,
      javascript,
      typescript,
      json,
      shellscript,
    ],
    engine: createJavaScriptRegexEngine(),
  })
  return instance
}

/** Add grammars beyond the built-in set (vue, vue-html, html, css, js, ts, json, shell). */
export function registerLanguages(...langs: (LanguageRegistration | LanguageRegistration[])[]): void {
  highlighter().loadLanguageSync(...langs)
}

function escapeHtml(code: string): string {
  return code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

/** Code → highlighted HTML. Unknown languages fall back to plain, escaped text. */
export function highlight(code: string, lang = 'vue'): string {
  const shiki = highlighter()
  const known = shiki.getLoadedLanguages().includes(lang)
  if (!known)
    return `<pre class="shiki" tabindex="0"><code>${escapeHtml(code)}</code></pre>`
  return shiki.codeToHtml(code, {
    lang,
    themes: { light: THEMES.light.name!, dark: THEMES.dark.name! },
    defaultColor: false,
  })
}
