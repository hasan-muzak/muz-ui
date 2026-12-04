<template>
  <DocsPage
    title="Highlight"
    description="Marks what someone searched for in a text."
    component="MHighlight"
  >
    <DocsPlayground
      component="MHighlight"
      :initial="{ text: 'İstanbul, Türkiye', query: 'istan' }"
      :hide="[]"
    />

    <DocsSection title="Basic">
      <p>
        Capitals and accents do not matter. When the words are not next to each other in the text, each is marked.
      </p>
      <DocsDemo name="highlight/Basic" />
    </DocsSection>

    <DocsSection title="Colours">
      <DocsDemo name="highlight/Colors" />
    </DocsSection>

    <DocsApi component="MHighlight" />
  </DocsPage>
</template>
