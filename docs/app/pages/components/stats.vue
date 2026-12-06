<script setup lang="ts">
import { figures } from '~/demos/stats/figures'
</script>

<template>
  <DocsPage
    title="Stats"
    description="Big figures with what they count, in a row of cells or beside a heading."
    component="MStats"
  >
    <DocsPlayground
      component="MStats"
      :initial="{ items: figures, class: 'w-full' }"
      :hide="['items']"
    />

    <p>
      A figure is the text it should read as (<code>99.99</code>, <code>12,000</code>), with a smaller <code>unit</code> after it, a <code>label</code> and a line more. Figures are in the page's display face (<code>--mz-font-display</code>), with tabular digits so a row of them lines up. The figures are a description list, so a screen reader says the label with its figure.
    </p>
    <DocsDemo name="stats/Row" />

    <DocsSection title="Looks">
      <p>
        The same five looks as every landing block. In <code>soft</code> the figures take the <code>color</code>.
      </p>
      <DocsDemo name="stats/Looks" />
    </DocsSection>

    <DocsSection title="Beside a heading">
      <p>
        <code>layout="aside"</code> puts the title and description beside the figures, two columns of them, and above them on a narrow container.
      </p>
      <DocsDemo name="stats/Aside" />
    </DocsSection>

    <DocsApi component="MStats" />
  </DocsPage>
</template>
