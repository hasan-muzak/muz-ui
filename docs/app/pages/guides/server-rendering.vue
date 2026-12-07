<template>
  <DocsPage
    title="Server rendering"
    description="Every component renders on the server, and the first render in the browser matches it."
  >
    <ul>
      <li>Nothing reads <code>window</code>, <code>document</code> or storage while rendering. What needs the browser, such as measuring or the editor, starts after mounting.</li>
      <li>The colour scheme is set by a script in the head before the page paints, so there is no flash of the wrong scheme.</li>
      <li>Numbers are written in the configured <code>locale</code>, not the browser's, so server and browser agree.</li>
      <li>Ids come from Vue's <code>useId</code>, so labels and ARIA references match after hydration.</li>
      <li>The code block highlights on the server; the JSON editor renders its text as a block of the same size until it starts.</li>
    </ul>

    <DocsSection title="In your own code">
      <p>
        The same rule keeps your pages free of hydration warnings: read the browser in <code>onMounted</code>, or with VueUse composables that do so, never in <code>setup</code> or a template.
      </p>
    </DocsSection>
  </DocsPage>
</template>
