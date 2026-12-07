<script setup lang="ts">
/**
 * The page for a chat or a coding agent: copy it as Markdown, open the Markdown, or open
 * ChatGPT or Claude with a prompt that points at it.
 */
const { path, copyPage, copied, copying, ask } = usePageMarkdown()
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
      <MListItem title="View as Markdown" description="The page as plain text" icon="markdown" :href="path" target="_blank" />
      <MListItem title="Open in ChatGPT" description="Ask questions about this page" icon="chat" @click="ask('https://chatgpt.com/?hints=search&q=')" />
      <MListItem title="Open in Claude" description="Ask questions about this page" icon="forum" @click="ask('https://claude.ai/new?q=')" />
    </MMenu>
  </div>
</template>
