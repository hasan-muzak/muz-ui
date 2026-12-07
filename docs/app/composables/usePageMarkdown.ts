import { useClipboard } from '@vueuse/core'

/**
 * The page as Markdown, for a chat or a coding agent: its address (`/<page>.md`, written by the
 * server from the page, `shared/page-markdown.ts`), a copy of it, and a chat opened on it.
 */
export function usePageMarkdown() {
  const route = useRoute()
  const path = computed(() => `${route.path === '/'
    ? '/index'
    : route.path.replace(/\/$/, '')}.md`)

  const { copy, copied } = useClipboard({ copiedDuring: 2000, legacy: true })
  const snackbar = useSnackbar()
  const copying = ref(false)

  async function copyPage(): Promise<void> {
    copying.value = true
    try {
      await copy(await $fetch<string>(path.value, { responseType: 'text' }))
    }
    catch {
      snackbar.error('Could not copy the page')
    }
    finally {
      copying.value = false
    }
  }

  /** Opened in a new tab, on a click: a chat that starts by reading this page. */
  function ask(base: string): void {
    const url = `${window.location.origin}${path.value}`
    const prompt = `Read ${url} so I can ask questions about it.`
    window.open(`${base}${encodeURIComponent(prompt)}`, '_blank', 'noopener')
  }

  return { path, copyPage, copied, copying, ask }
}
