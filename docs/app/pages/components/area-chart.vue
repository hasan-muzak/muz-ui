<script setup lang="ts">
const series = ['desktop', 'mobile']
const data = Array.from({ length: 30 }, (_, day) => ({
  date: new Date(Date.UTC(2026, 10, 6 + day)).toISOString().slice(0, 10),
  desktop: Math.round(920 + 260 * Math.sin(day / 3.2) + day * 37 % 110),
  mobile: Math.round(540 + 130 * Math.cos(day / 2.6) + day * 53 % 90),
}))
</script>

<template>
  <DocsPage
    title="Area chart"
    description="How something changes, and how much of it there is."
    component="MAreaChart"
  >
    <DocsPlayground
      component="MAreaChart"
      :initial="{ data, x: 'date', series, label: 'Area chart' }"
      :hide="['data', 'x', 'series', 'format', 'xFormat', 'references', 'active', 'hidden', 'xType', 'timeZone']"
    />

    <DocsDemo name="area-chart/Basic" />

    <DocsSection title="Stacked">
      <p>
        With <code>stacked</code> the top line is all of them together. The tooltip has the sum.
      </p>
      <DocsDemo name="area-chart/Stacked" />
    </DocsSection>

    <DocsSection title="Shares">
      <p>
        <code>stacked="percent"</code> shows the part each has. Give it the real values.
      </p>
      <DocsDemo name="area-chart/Percent" />
    </DocsSection>

    <DocsSection title="Fill">
      <p>
        <code>solid</code> is the same from top to bottom.
      </p>
      <DocsDemo name="area-chart/Fill" />
    </DocsSection>

    <DocsSection title="In a card">
      <p>
        In the <code>media</code> slot of a <NuxtLink to="/components/card">card</NuxtLink> a <code>sparkline</code> goes to the edges.
      </p>
      <DocsDemo name="area-chart/Cards" />
    </DocsSection>

    <DocsSection title="More">
      <p>
        Dates, references, gaps, <code>line-width</code>, the tooltip and <code>v-model:active</code> are the same as in a <NuxtLink to="/components/line-chart">line chart</NuxtLink>.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part of the chart: the axes (<code>yAxis</code>, <code>xAxis</code>, <code>tick</code>), <code>plot</code>, <code>grid</code>, <code>cursor</code>, <code>area</code>, the ends of its gradient (<code>gradientStart</code>, <code>gradientEnd</code>), <code>line</code>, <code>dot</code>, <code>reference</code>, the empty state (<code>empty</code>, <code>ghost</code>, <code>emptyLabel</code>), the legend (<code>legend</code>, <code>legendItem</code>, <code>swatch</code>, <code>legendName</code>, <code>legendValue</code>) and the tooltip (<code>tooltip</code>, <code>tooltipTitle</code>, <code>tooltipName</code>, <code>tooltipValue</code>, <code>tooltipTotal</code>). A class given there comes after the theme's and wins a conflict.
      </p>
      <DocsDemo name="area-chart/Styling" />
    </DocsSection>

    <DocsApi component="MAreaChart" />
  </DocsPage>
</template>
