<script setup lang="ts">
const trend = Array.from({ length: 24 }, (_, hour) => ({
  time: Date.UTC(2026, 11, 5, hour),
  value: Math.round(40 + 18 * Math.sin(hour / 2.5) + hour * 5 % 7),
}))
</script>

<template>
  <DocsPage
    title="Metric"
    description="A number at a glance: how it changed, where it is going and how close it is to a limit."
    component="MMetric"
  >
    <DocsPlayground
      component="MMetric"
      :initial="{ title: 'Total requests', value: 1012, previous: 1681, trend, class: 'w-72' }"
      :hide="['trend', 'format', 'x', 'y', 'to', 'href']"
    />

    <DocsDemo name="metric/Basic" />

    <DocsSection title="A card each">
      <p>
        In an <code>MCardGroup</code>, each metric is its own card. <code>columns</code> says how many are beside each other from a width of the screen on. It is CSS, so the server renders the same.
      </p>
      <DocsDemo name="metric/Cards" />
    </DocsSection>

    <DocsSection title="All in one card">
      <p>
        With <code>joined</code> they are in one box, with lines between them that follow the columns.
      </p>
      <DocsDemo name="metric/Row" />
    </DocsSection>

    <DocsSection title="Inside a card">
      <p>
        Without a line around them, they are a part of another card.
      </p>
      <DocsDemo name="metric/InCard" />
    </DocsSection>

    <DocsSection title="Change">
      <p>
        <code>previous</code> shows how much it changed, and its tooltip what it was. <code>better</code> says which way is good: more errors are red.
      </p>
      <DocsDemo name="metric/Change" />
    </DocsSection>

    <DocsSection title="Charts">
      <p>
        <code>trend</code> draws a small chart along the bottom. It only shows the shape, so it has no tooltip: the number is above it.
      </p>
      <DocsDemo name="metric/Charts" />
    </DocsSection>

    <DocsSection title="Sparkline">
      <p>
        The chart takes the settings of a chart that matter for a small one: <code>line-width</code>, <code>curve</code>, <code>fill</code>, <code>points</code> and <code>dashed</code> for a line or an area, <code>bar-width</code> and <code>bar-radius</code> for bars. <code>chart-min="auto"</code> starts the scale close to the smallest value, so small changes show.
      </p>
      <DocsDemo name="metric/Sparkline" />
    </DocsSection>

    <DocsSection title="Limits">
      <p>
        <code>max</code> is for what a plan allows. The bar turns orange at 80% and red when it is reached.
      </p>
      <DocsDemo name="metric/Limits" />
    </DocsSection>

    <DocsSection title="No data and loading">
      <p>
        A missing value is <code>-</code>, and a chart without values says so. While <code>loading</code>, a <code>skeleton</code> stands in for the numbers, which suits the first load. With <code>loader="progress"</code> they stay and a bar runs at the top, which suits newer numbers.
      </p>
      <DocsDemo name="metric/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the parts of the metric (<code>content</code>, <code>figure</code>, <code>value</code>, <code>unit</code>, <code>limit</code>, <code>change</code>, <code>changeIcon</code>, <code>meter</code>, <code>skeleton</code>, <code>description</code>, <code>chart</code>, <code>empty</code>), the card's as <code>MCard</code> has them (<code>title</code>, <code>info</code>, <code>header</code>…), and those of the components in it under their part: <code>changeTooltip</code>, <code>meterBar</code>, <code>skeletonBar</code>, <code>chartArea</code>.
      </p>
      <DocsDemo name="metric/Styling" />
    </DocsSection>

    <DocsApi component="MMetric" />
  </DocsPage>
</template>
