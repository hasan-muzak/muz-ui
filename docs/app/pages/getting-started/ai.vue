<template>
  <DocsPage
    title="AI agents"
    description="Every page of these docs is also Markdown, and the whole library is in two text files, for chats and coding agents."
  >
    <DocsSection title="Copy a page">
      <p>
        The <strong>Copy page</strong> button at the top of every page copies it as Markdown: the text, the code of every example, and the component's props, slots, events and parts. Its menu also opens the Markdown, or starts a chat in ChatGPT or Claude that reads the page.
      </p>
    </DocsSection>

    <DocsSection title="Markdown of any page">
      <p>
        Add <code>.md</code> to a page's address: <code>/components/button</code> becomes <a href="/components/button.md">/components/button.md</a>. An agent can fetch it like any file.
      </p>
    </DocsSection>

    <DocsSection title="llms.txt">
      <ul>
        <li><a href="/llms.txt">/llms.txt</a> is the index: what the library is, its rules in a paragraph, and every page with what it is for.</li>
        <li><a href="/llms-full.txt">/llms-full.txt</a> is everything at once: setup, conventions, and the API of every component. It is generated from the code, so it is never behind.</li>
      </ul>
      <p>
        Both are in the repository too, so an agent working in a checkout can read them without the site.
      </p>
    </DocsSection>

    <DocsSection title="A prompt that works">
      <p>
        Point the agent at the index first; it then reads only the pages it needs.
      </p>
      <DocsCode file="ai/prompt.md" />
    </DocsSection>

    <DocsSection title="Rules agents get wrong">
      <ul>
        <li>Components are <code>M</code> + name and are auto-imported; there is nothing to import in Nuxt.</li>
        <li>Colours are roles (<code>bg-surface</code>, <code>text-on-surface-variant</code>, <code>border-outline-variant</code>), never literal colours, and never <code>dark:</code>.</li>
        <li>Extra classes for an inner element go in <code>ui</code>, not in a deep selector.</li>
        <li>Nothing may read <code>window</code> or <code>localStorage</code> while rendering; the server renders every page.</li>
      </ul>
    </DocsSection>
  </DocsPage>
</template>
