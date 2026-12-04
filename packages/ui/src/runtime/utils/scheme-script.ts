import type { SchemePreference } from '../config'
import { DEFAULT_STORAGE_KEY } from '../config'

export interface SchemeScriptOptions {
  storageKey?: string
  scheme?: SchemePreference
}

/**
 * A tiny blocking script for <head>. It puts `light` or `dark` on <html>
 * before first paint, from the visitor's stored choice or the configured
 * default, so a server-rendered or static page never flashes the wrong scheme.
 */
export function colorSchemeScript(options: SchemeScriptOptions = {}): string {
  const key = JSON.stringify(options.storageKey ?? DEFAULT_STORAGE_KEY)
  const fallback = JSON.stringify(options.scheme ?? 'auto')
  return `(function(){try{var d=document.documentElement,s=localStorage.getItem(${key})||${fallback};if(s!=="light"&&s!=="dark")s=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.classList.remove("light","dark");d.classList.add(s)}catch(e){}})()`
}
