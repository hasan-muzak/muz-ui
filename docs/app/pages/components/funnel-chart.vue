<script setup lang="ts">
const steps = [
  { label: 'Visited', value: 12480 },
  { label: 'Signed up', value: 3120 },
  { label: 'Activated', value: 1870 },
  { label: 'Subscribed', value: 412 },
]
</script>

<template>
  <DocsPage
    title="Funnel chart"
    description="How many are left at each step, and how many drop out between them: visit, sign up, pay."
    component="MFunnelChart"
  >
    <DocsPlayground
      component="MFunnelChart"
      :initial="{ steps, label: 'Signups', class: 'w-full max-w-xl' }"
      :hide="['steps', 'format', 'labels']"
    />

    <DocsDemo name="funnel-chart/Basic" />

    <p>
      Each step is a column with its name, how many got that far, their share of the first step and how many of the step before dropped out. Its bar stands in a track as high as the largest step, and what the step before had shows behind it, faded: the part that dropped out. Pointing at a step steps the others back and opens the tooltip of the other charts, with the value, its share of the first and the share of the step before. The funnel is one tab stop: the arrow keys, <kbd>Home</kbd> and <kbd>End</kbd> read the steps, <kbd>Enter</kbd> sends <code>@select</code>. <code>v-model:active</code> is the key of the step that is pointed at.
    </p>

    <DocsSection title="Vertical">
      <p>
        <code>orientation="vertical"</code> puts the steps below each other, as bars that narrow from the middle, with the names at the start and the numbers at the end. The arrow down reads the next step.
      </p>
      <DocsDemo name="funnel-chart/Vertical" />
    </DocsSection>

    <DocsSection title="Labels">
      <p>
        <code>labels</code> chooses what a step says, in this order: <code>value</code>, <code>share</code> of the first step, <code>conversion</code> from the step before (<code>58%</code>) and <code>drop</code>, how many of them did not go on (<code>-42%</code>). <code>false</code> leaves the names alone. The tooltip always has all of it. <code>height</code> is that of the tracks of steps side by side.
      </p>
      <DocsDemo name="funnel-chart/Labels" />
    </DocsSection>

    <DocsSection title="Format">
      <p>
        <code>format</code> is that of the charts: options for <code>Intl.NumberFormat</code>, or a function. The steps ask it with <code>'axis'</code> and the tooltip with <code>'tooltip'</code>, so the steps can be short and the tooltip exact.
      </p>
      <DocsDemo name="funnel-chart/Format" />
    </DocsSection>

    <DocsSection title="Colors">
      <p>
        All steps are in one colour, the first of the charts' by default. <code>color</code> changes it, and a step can have its own: a colour of the theme, <code>1</code> to <code>8</code> for the charts' own, or any CSS colour.
      </p>
      <DocsDemo name="funnel-chart/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> is the size of the text, from <code>xs</code> to <code>xl</code>, and the thickness of the bars below each other. In an <code>MCard</code> it takes the card's. <code>radius</code> is that of the bars.
      </p>
      <DocsDemo name="funnel-chart/Sizes" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without steps, made-up steps stand in, with skeletons for their names. Without steps, or when the first is nothing, they stand behind <code>emptyText</code>, or the <code>#empty</code> slot.
      </p>
      <DocsDemo name="funnel-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>plot</code>, <code>step</code>, <code>label</code>, <code>figures</code>, <code>value</code>, <code>share</code>, <code>conversion</code>, <code>track</code>, <code>dropped</code> and <code>bar</code>, the made-up steps (<code>ghost</code>, <code>ghostBar</code>, <code>empty</code>, <code>emptyLabel</code>, <code>emptyText</code>), the tooltip's parts as in the other charts (<code>tooltip</code>, <code>tooltipItems</code>, <code>swatch</code>, <code>tooltipName</code>, <code>tooltipValue</code>, <code>tooltipTotal</code>, <code>tooltipTotalValue</code>), and <code>skeleton</code> with the skeleton's own parts under it (<code>skeletonBar</code>). A step's own <code>ui</code> reaches its parts and wins over the funnel's.
      </p>
      <DocsDemo name="funnel-chart/Styling" />
    </DocsSection>

    <DocsApi component="MFunnelChart" />
  </DocsPage>
</template>
