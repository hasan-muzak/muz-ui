<template>
  <DocsPage
    title="Divider"
    description="A thin line between things."
    component="MDivider"
  >
    <DocsPlayground component="MDivider" :initial="{ label: 'or' }" />

    <DocsSection title="Basic">
      <DocsDemo name="divider/Basic" />
    </DocsSection>

    <DocsSection title="With text">
      <DocsDemo name="divider/Label" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches both parts: <code>root</code> is the line and <code>label</code> the text in it. A quieter line, and not its text, is <code>[--mz-divider-opacity:0.5]</code> on <code>root</code>; for all dividers set it in <code>defaults: { MDivider: { ui: { root: '…' } } }</code>.
      </p>
      <DocsDemo name="divider/Styling" />
    </DocsSection>

    <DocsSection title="Vertical">
      <p>
        It is as tall as the row it is in.
      </p>
      <DocsDemo name="divider/Vertical" />
    </DocsSection>

    <DocsSection title="In a list or menu">
      <p>
        Put it between the items of an <code>MList</code> or <code>MMenu</code>, or add <code>{ type: 'divider' }</code> to <code>items</code>.
      </p>
    </DocsSection>

    <DocsApi component="MDivider" />
  </DocsPage>
</template>
