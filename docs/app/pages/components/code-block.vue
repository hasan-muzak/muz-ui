<template>
  <DocsPage
    title="Code block"
    description="Syntax-highlighted code whose colours follow the theme and colour scheme."
    component="MCodeBlock"
  >
    <p>
      Highlighting uses Shiki and runs during render, on the server as well, so there is no flash of plain text. It is exported from <code>@muz/ui/code</code>, so apps that show no code do not load it. The code in every example on this site is rendered with it.
    </p>

    <DocsPlayground
      component="MCodeBlock"
      :initial="{ code: 'const answer: number = 42', lang: 'ts', filename: 'answer.ts' }"
    />

    <DocsSection title="Basic">
      <DocsDemo name="code-block/Basic" />
    </DocsSection>

    <DocsSection title="Filename">
      <DocsDemo name="code-block/Filename" />
    </DocsSection>

    <DocsSection title="Languages">
      <p>
        Vue, template fragments (<code>vue-html</code>), HTML, CSS, JavaScript, TypeScript, JSON and shell are built in. Add others with <code>registerLanguages()</code>. An unknown language falls back to plain text.
      </p>
      <DocsDemo name="code-block/Languages" />
    </DocsSection>

    <DocsApi component="MCodeBlock" />
  </DocsPage>
</template>
