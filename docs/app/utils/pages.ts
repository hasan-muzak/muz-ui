import type { NavItem } from './nav'
import pkg from '../../../package.json'
import { GUIDE_SECTIONS, PAGE_GROUPS } from './nav'

/** Where the docs and the library live on GitHub. */
export const REPOSITORY = pkg.repository.url.replace(/^git\+/, '').replace(/\.git$/, '')

/** A file of the repository on GitHub, as shown or opened for editing. */
export function repositoryUrl(path: string, mode: 'blob' | 'edit' = 'blob'): string {
  return `${REPOSITORY}/${mode}/main/${path}`
}

/** A new issue, with the page it is about in its title. */
export function issueUrl(title: string): string {
  return `${REPOSITORY}/issues/new?title=${encodeURIComponent(`[docs] ${title}: `)}`
}

/** A page of the sidebar, with the heading it is under. */
export interface DocsPageEntry extends NavItem {
  section: string
}

/** Every page in the order of the sidebar: the guides, then the components. */
export const ALL_PAGES: DocsPageEntry[] = [
  ...GUIDE_SECTIONS.flatMap(({ title, pages }) => pages.map(page => ({ ...page, section: title }))),
  ...PAGE_GROUPS.flatMap(({ title, pages }) => pages.map(page => ({ ...page, section: title }))),
]

const normalise = (path: string): string => path.replace(/\/$/, '') || '/'

/** The page at `path` with the ones before and after it. */
export function pageNeighbours(path: string): { page?: DocsPageEntry, previous?: DocsPageEntry, next?: DocsPageEntry } {
  const index = ALL_PAGES.findIndex(page => page.to === normalise(path))
  if (index === -1)
    return {}
  return {
    page: ALL_PAGES[index],
    previous: ALL_PAGES[index - 1],
    next: ALL_PAGES[index + 1],
  }
}

// Only the names: the pages themselves are not loaded.
const PAGE_FILES = Object.keys(import.meta.glob('../pages/**/*.vue'))

/** The file of the page at `path` in the repository: `docs/app/pages/components/button.vue`. */
export function pageSourceFile(path: string): string | undefined {
  const route = normalise(path) === '/'
    ? '/index'
    : normalise(path)
  const file = [`../pages${route}.vue`, `../pages${route}/index.vue`].find(candidate => PAGE_FILES.includes(candidate))
  return file && `docs/app/pages${file.slice('../pages'.length)}`
}
