<script setup lang="ts">
import { useClipboard } from '@vueuse/core'

/**
 * The page for a chat or a coding agent: copy it as Markdown, open the Markdown, or open
 * ChatGPT or Claude with a prompt that points at it. The Markdown is `/<page>.md`, written by
 * the server from this page (`shared/page-markdown.ts`).
 */
const route = useRoute()
const markdownPath = computed(() => `${route.path === '/'
  ? '/index'
  : route.path.replace(/\/$/, '')}.md`)

const { copy, copied } = useClipboard({ copiedDuring: 2000, legacy: true })
const snackbar = useSnackbar()
const copying = ref(false)

async function copyPage(): Promise<void> {
  copying.value = true
  try {
    await copy(await $fetch<string>(markdownPath.value, { responseType: 'text' }))
  }
  catch {
    snackbar.error('Could not copy the page')
  }
  finally {
    copying.value = false
  }
}

/** Opened in a new tab: a chat that starts by reading this page. */
function ask(base: string): void {
  const url = `${window.location.origin}${markdownPath.value}`
  const prompt = `Read ${url} so I can ask questions about it.`
  window.open(`${base}${encodeURIComponent(prompt)}`, '_blank', 'noopener')
}
</script>

<template>
  <div class="flex shrink-0 items-center">
    <MButton
      variant="outlined"
      size="sm"
      :icon="copied ? 'check' : 'content_copy'"
      :loading="copying"
      class="rounded-e-none"
      @click="copyPage"
    >
      {{ copied ? 'Copied' : 'Copy page' }}
    </MButton>
    <MMenu align="end">
      <template #trigger>
        <MButton variant="outlined" size="sm" icon="keyboard_arrow_down" aria-label="More ways to use this page" class="-ms-px rounded-s-none" />
      </template>
      <MListItem title="Copy as Markdown" description="For a chat or an agent" icon="content_copy" @click="copyPage" />
      <MListItem title="View as Markdown" description="The page as plain text" icon="markdown" :href="markdownPath" target="_blank" />
      <MListItem title="Open in ChatGPT" description="Ask questions about this page" icon="chat" @click="ask('https://chatgpt.com/?hints=search&q=')" />
      <MListItem title="Open in Claude" description="Ask questions about this page" icon="forum" @click="ask('https://claude.ai/new?q=')" />
    </MMenu>
  </div>
</template>
