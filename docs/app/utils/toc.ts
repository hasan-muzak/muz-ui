import type { InjectionKey } from 'vue'

export interface TocItem {
  id: string
  title: string
  level: 2 | 3
}

export const TOC: InjectionKey<TocItem[]> = Symbol('docs-toc')

export function slugify(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

/** Adds a heading to the page's "On this page" list for as long as it is mounted. */
export function useTocEntry(item: TocItem): void {
  const toc = inject(TOC, undefined)
  if (!toc)
    return
  if (!toc.some(entry => entry.id === item.id))
    toc.push(item)
  onUnmounted(() => {
    const index = toc.findIndex(entry => entry.id === item.id)
    if (index !== -1)
      toc.splice(index, 1)
  })
}
