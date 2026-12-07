<script setup lang="ts">
const data = Array.from({ length: 24 }, (_, hour) => ({
  time: Date.UTC(2026, 11, 5, hour),
  requests: Math.round(40 + 25 * Math.sin(hour / 3) + (hour * 7) % 9),
  errors: Math.round(3 + 2 * Math.cos(hour / 2)),
}))
</script>

<template>
  <DocsPage
    title="Chart card"
    description="The large chart of a dashboard: a card with what it shows, the totals in its legend and room for what to group by."
    component="MChartCard"
  >
    <DocsPlayground
      component="MChartCard"
      :initial="{ title: 'Requests over time', data, x: 'time', xType: 'time', series: [{ key: 'requests', name: 'Requests' }, { key: 'errors', name: 'Errors' }], class: 'w-[36rem] max-w-full' }"
      :hide="['data', 'x', 'series', 'format', 'xFormat', 'references', 'active', 'hidden']"
    />

    <DocsDemo name="chart-card/Basic" />

    <DocsSection title="A dashboard">
      <p>
        In an <code>MCardGroup</code> with <code>columns</code>, two beside each other from a wide screen on. <code>chart</code> is <code>line</code>, <code>area</code> or <code>bar</code>, and the props of that chart go through, such as <code>stacked</code>.
      </p>
      <DocsDemo name="chart-card/Dashboard" />
    </DocsSection>

    <DocsSection title="Layered">
      <p>
        <code>layout="layered"</code> puts the title, its <code>info</code> and the actions on a tray around the chart, as in an analytics page that has filters above. <code>total</code> begins the legend with the sum of all series, here all requests.
      </p>
      <DocsDemo name="chart-card/Layered" />
    </DocsSection>

    <DocsSection title="Choosing in the title">
      <p>
        The <code>title</code> slot takes a control in place of the text, when the card shows one of several things. An <code>MSelect</code> with <code>variant="text"</code> looks like the title until it is pointed at; an <code>MMenu</code> can also have submenus. Give the chart a <code>label</code>, as the title is no longer its name.
      </p>
      <DocsDemo name="chart-card/TitleChoice" />
    </DocsSection>

    <DocsSection title="Totals">
      <p>
        The legend shows the <code>sum</code> of each series, also of only one. <code>summary</code> can be <code>average</code>, <code>min</code>, <code>max</code>, <code>last</code>, a function or <code>false</code>. It is written with <code>format</code>, as the axis is.
      </p>
      <DocsDemo name="chart-card/Summary" />
    </DocsSection>

    <DocsSection title="No data and loading">
      <p>
        While <code>loading</code>, a bar runs at the top and what is there stays. Without anything yet, the chart draws a made-up line. A legend without values has the names only.
      </p>
      <DocsDemo name="chart-card/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the card's parts as <code>MCard</code> has them (<code>title</code>, <code>info</code>, <code>header</code>, <code>tooltip</code>…), and the chart's under <code>chart</code>: <code>chartLine</code>, <code>chartTick</code>, <code>chartLegendItem</code>, <code>chartTooltipTitle</code> and every other part of the <NuxtLink to="/components/line-chart">chart</NuxtLink>.
      </p>
      <DocsDemo name="chart-card/Styling" />
    </DocsSection>

    <DocsApi component="MChartCard" />
  </DocsPage>
</template>
