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
    title="Bar chart"
    description="Amounts beside each other, or on top of each other."
    component="MBarChart"
  >
    <DocsPlayground
      component="MBarChart"
      :initial="{ data, x: 'date', series, label: 'Bar chart' }"
      :hide="['data', 'x', 'series', 'format', 'xFormat', 'references', 'active', 'hidden', 'xType', 'timeZone']"
    />

    <DocsDemo name="bar-chart/Basic" />

    <DocsSection title="Side by side">
      <p>
        Several <code>series</code> are beside each other.
      </p>
      <DocsDemo name="bar-chart/Grouped" />
    </DocsSection>

    <DocsSection title="Stacked">
      <p>
        <code>stacked</code> puts them on each other, and <code>percent</code> shows the part each has. Colours of the theme are for series that mean something good or bad.
      </p>
      <DocsDemo name="bar-chart/Stacked" />
    </DocsSection>

    <DocsSection title="Horizontal">
      <p>
        For names that need room, such as a ranking. It is as high as it needs to be. <code>show-values</code> writes the value at the end of each bar.
      </p>
      <DocsDemo name="bar-chart/Horizontal" />
    </DocsSection>

    <DocsSection title="Below zero">
      <p>
        Bars go down from zero.
      </p>
      <DocsDemo name="bar-chart/Negative" />
    </DocsSection>

    <DocsSection title="Pointing at it">
      <p>
        The line is behind the bar, and the others step back. <code>cursor="band"</code> is around the bar.
      </p>
      <DocsDemo name="bar-chart/Cursor" />
    </DocsSection>

    <DocsSection title="In a card">
      <p>
        With <code>v-model:active</code> the value can be shown somewhere else than in a tooltip.
      </p>
      <DocsDemo name="bar-chart/InCard" />
    </DocsSection>

    <DocsSection title="Look">
      <DocsDemo name="bar-chart/Look" />
    </DocsSection>

    <DocsSection title="More">
      <p>
        Dates, references and the tooltip are the same as in a <NuxtLink to="/components/line-chart">line chart</NuxtLink>.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part of the chart: the axes (<code>yAxis</code>, <code>xAxis</code>, <code>tick</code>, and <code>rowName</code>, <code>rowNameText</code> beside <code>horizontal</code> bars), <code>plot</code>, <code>grid</code>, <code>cursor</code>, <code>band</code>, <code>column</code>, <code>bar</code>, <code>value</code>, the empty state, the legend (<code>legend</code>, <code>legendItem</code>, <code>swatch</code>, <code>legendName</code>, <code>legendValue</code>) and the tooltip (<code>tooltip</code>, <code>tooltipTitle</code>, <code>tooltipName</code>, <code>tooltipValue</code>, <code>tooltipTotal</code>). With <code>horizontal</code>, <code>xAxis</code> is still the names and <code>yAxis</code> the values.
      </p>
      <DocsDemo name="bar-chart/Styling" />
    </DocsSection>

    <DocsApi component="MBarChart" />
  </DocsPage>
</template>
