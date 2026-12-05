import type { MuzStorage } from '../config'

const YEAR = 60 * 60 * 24 * 365

function parse(header: string | undefined, key: string): string | undefined {
  for (const pair of (header ?? '').split(';')) {
    const at = pair.indexOf('=')
    // An empty one is one being removed.
    if (at > 0 && decodeURIComponent(pair.slice(0, at).trim()) === key)
      return decodeURIComponent(pair.slice(at + 1).trim()) || undefined
  }
  return undefined
}

/**
 * A visitor's choices in cookies: read from the request on the server, from `document.cookie`
 * in the browser, which is also where they are written. `header` gives the request's.
 */
export function cookieStorage(header: () => string | undefined): MuzStorage {
  const inBrowser = typeof document !== 'undefined'
  return {
    get: key => parse(inBrowser
      ? document.cookie
      : header(), key),
    set: (key, value) => {
      if (!inBrowser)
        return
      const name = encodeURIComponent(key)
      document.cookie = value === undefined
        ? `${name}=; Path=/; Max-Age=0; SameSite=Lax`
        : `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${YEAR}; SameSite=Lax`
    },
  }
}
