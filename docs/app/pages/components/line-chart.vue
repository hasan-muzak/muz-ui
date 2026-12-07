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
    title="Line chart"
    description="How something changes over time."
    component="MLineChart"
  >
    <DocsPlayground
      component="MLineChart"
      :initial="{ data, x: 'date', series, label: 'Line chart' }"
      :hide="['data', 'x', 'series', 'format', 'xFormat', 'references', 'active', 'hidden', 'xType', 'timeZone']"
    />

    <DocsDemo name="line-chart/Basic" />

    <DocsSection title="Dates and times">
      <p>
        Text such as <code>2026-12-05</code> and <code>Date</code>s are times by themselves. The axis shows those that mean something, as many as fit: midnight, a Monday, the first of a month. Moments are shown in <code>time-zone</code>.
      </p>
      <DocsDemo name="line-chart/Time" />
    </DocsSection>

    <DocsSection title="Comparing">
      <p>
        <code>dashed</code> is for what is not quite the same, such as last year or a forecast. A <code>value</code> is shown in the legend. Press a name there to hide it.
      </p>
      <DocsDemo name="line-chart/Compare" />
    </DocsSection>

    <DocsSection title="Curves">
      <p>
        <code>smooth</code> never goes past a value. <code>step</code> is for what stays the same until it changes, such as a price.
      </p>
      <DocsDemo name="line-chart/Curves" />
    </DocsSection>

    <DocsSection title="Thickness">
      <p>
        <code>line-width</code> is for all lines, and the <code>width</code> of a series for its own. Dots and dashes grow with it.
      </p>
      <DocsDemo name="line-chart/Width" />
    </DocsSection>

    <DocsSection title="Missing values">
      <p>
        Where a value is <code>null</code> there is no line. <code>connect</code> draws it on.
      </p>
      <DocsDemo name="line-chart/Gaps" />
    </DocsSection>

    <DocsSection title="Limits and events">
      <p>
        <code>references</code> draws lines at a value or at a moment.
      </p>
      <DocsDemo name="line-chart/References" />
    </DocsSection>

    <DocsSection title="Pointing at it">
      <p>
        A broken line shows the row, and the tooltip every series of it. The arrow keys do the same. Give several charts the same <code>v-model:active</code> and they point together.
      </p>
      <DocsDemo name="line-chart/Together" />
    </DocsSection>

    <DocsSection title="Your own tooltip">
      <p>
        The <code>tooltip</code> slot has the whole row, also fields that are not shown.
      </p>
      <DocsDemo name="line-chart/Tooltip" />
    </DocsSection>

    <DocsSection title="In a small place">
      <p>
        <code>sparkline</code> is only the shape. It can still be pointed at.
      </p>
      <DocsDemo name="line-chart/Sparkline" />
    </DocsSection>

    <DocsSection title="Empty and loading">
      <p>
        Without values there is a quiet shape. While <code>loading</code>, what is there stays.
      </p>
      <DocsDemo name="line-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part of the chart: the axes (<code>yAxis</code>, <code>xAxis</code>, <code>tick</code>), <code>plot</code>, <code>grid</code>, <code>cursor</code>, <code>line</code>, <code>dot</code>, <code>reference</code>, <code>referenceLabel</code>, the empty state (<code>empty</code>, <code>ghost</code>, <code>emptyLabel</code>), the legend (<code>legend</code>, <code>legendItem</code>, <code>swatch</code>, <code>legendName</code>, <code>legendValue</code>) and the tooltip (<code>tooltip</code>, <code>tooltipTitle</code>, <code>tooltipName</code>, <code>tooltipValue</code>, <code>tooltipTotal</code>).
      </p>
      <DocsDemo name="line-chart/Styling" />
    </DocsSection>

    <DocsApi component="MLineChart" />
  </DocsPage>
</template>
