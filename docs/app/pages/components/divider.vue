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

    <DocsSection title="Opacity">
      <p>
        <code>opacity</code> makes the line quieter, and not the text in it. For all dividers set <code>defaults: { MDivider: { opacity: 0.5 } }</code>.
      </p>
      <DocsDemo name="divider/Opacity" />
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
