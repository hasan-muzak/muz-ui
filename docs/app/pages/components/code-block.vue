<template>
  <DocsPage
    title="Code block"
    description="Syntax-highlighted code whose colours follow the theme and colour scheme."
    component="MCodeBlock"
  >
    <p>
      Highlighting uses Shiki and runs during render, on the server as well, so there is no flash of plain text. It is exported from <code>@badelellc/ui/code</code>, so apps that show no code do not load it. The code in every example on this site is rendered with it.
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

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>header</code>, <code>filename</code>, <code>body</code>, <code>copy</code>, and the copy button's own parts under <code>copy</code> (<code>copyButton</code>, <code>copyTooltip</code>, <code>copyButtonIcon</code>).
      </p>
      <DocsDemo name="code-block/Styling" />
    </DocsSection>

    <DocsApi component="MCodeBlock" />
  </DocsPage>
</template>
