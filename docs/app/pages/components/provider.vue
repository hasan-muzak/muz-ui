<template>
  <DocsPage
    title="Provider"
    description="Overrides theme, colour scheme, shape, ripple, icons, default props or tokens for part of the page."
    component="MProvider"
  >
    <p>
      App-wide settings belong in <code>nuxt.config</code> or <code>createMuz()</code>, where they compile to CSS. Use a provider only for exceptions. It renders an element with <code>display: contents</code>, so it adds no box to the layout.
    </p>

    <DocsSection title="Colour scheme">
      <p>
        Forces light or dark for a subtree, such as a dark sidebar in a light app.
      </p>
      <DocsDemo name="provider/Scheme" />
    </DocsSection>

    <DocsSection title="Theme">
      <p>
        Both themes can be on one page when both theme stylesheets are imported.
      </p>
      <DocsDemo name="provider/Theme" />
    </DocsSection>

    <DocsSection title="Tokens">
      <p>
        <code>tokens</code> sets design tokens directly, by their name without the <code>--mz-</code> prefix.
      </p>
      <DocsDemo name="provider/Tokens" />
    </DocsSection>

    <DocsSection title="Default props">
      <p>
        <code>defaults</code> changes default props per component. A prop passed explicitly still wins.
      </p>
      <DocsDemo name="provider/Defaults" />
    </DocsSection>

    <DocsSection title="Icons and shape">
      <DocsDemo name="provider/Icons" />
    </DocsSection>

    <DocsApi component="MProvider" />
  </DocsPage>
</template>
