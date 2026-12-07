<script setup lang="ts">
const data = [
  {
    name: 'Gateway',
    team: 'Platform',
    latency: 42,
    errors: 0.3,
    calls: 182000,
  },
  {
    name: 'Auth',
    team: 'Platform',
    latency: 65,
    errors: 0.6,
    calls: 96000,
  },
  {
    name: 'Billing',
    team: 'Payments',
    latency: 210,
    errors: 1.8,
    calls: 12400,
  },
  {
    name: 'Invoices',
    team: 'Payments',
    latency: 340,
    errors: 2.9,
    calls: 6100,
  },
  {
    name: 'Search',
    team: 'Discovery',
    latency: 120,
    errors: 0.9,
    calls: 74000,
  },
  {
    name: 'Feed',
    team: 'Discovery',
    latency: 95,
    errors: 0.7,
    calls: 120000,
  },
  {
    name: 'Mail',
    team: 'Platform',
    latency: 410,
    errors: 3.6,
    calls: 8800,
  },
]
</script>

<template>
  <DocsPage
    title="Scatter chart"
    description="Points by two values, and a third as their size: how two measures relate."
    component="MScatterChart"
  >
    <DocsPlayground
      component="MScatterChart"
      :initial="{ data, x: 'latency', y: 'errors', name: 'name', label: 'Services', xLabel: 'Latency (ms)', yLabel: 'Errors (%)' }"
      :hide="['data', 'x', 'y', 'size', 'name', 'groupBy', 'series', 'format', 'xFormat', 'sizeFormat', 'references', 'active', 'hidden']"
    />

    <DocsDemo name="scatter-chart/Basic" />

    <DocsSection title="Series">
      <p>
        <code>group-by</code> names the field that puts each point in a series, with its colour and its entry in the legend. Pressing one hides it. <code>series</code> names and colours them, and sets their order.
      </p>
      <DocsDemo name="scatter-chart/Series" />
    </DocsSection>

    <DocsSection title="Bubbles">
      <p>
        With <code>size</code> the points are bubbles whose area grows with a third value, from <code>min-radius</code> to <code>max-radius</code>. Large ones are drawn below small ones, and all of them can be seen through.
      </p>
      <DocsDemo name="scatter-chart/Bubble" />
    </DocsSection>

    <DocsSection title="Formats and lines">
      <p>
        <code>x-format</code>, <code>format</code> and <code>size-format</code> write each value, as options for <code>Intl.NumberFormat</code> or a function. The axes begin close to the least value unless <code>x-min</code> and <code>min</code> say otherwise. <code>references</code> draws lines at a value of either axis, such as a limit.
      </p>
      <DocsDemo name="scatter-chart/Format" />
    </DocsSection>

    <DocsSection title="Pointing and the keys">
      <p>
        The tooltip shows the point nearest the pointer, with lines to both axes, and the others step back. The plot is one stop for <kbd>Tab</kbd>: the arrows go from point to point, from the least <code>x</code> to the most, and a screen reader says each one. <kbd>Enter</kbd> or a click sends <code>select</code> with the point and its row.
      </p>
    </DocsSection>

    <DocsSection title="Empty and loading">
      <p>
        While <code>loading</code>, what is there stays.
      </p>
      <DocsDemo name="scatter-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>body</code>, <code>plot</code>, <code>grid</code>, <code>cursor</code>, <code>marks</code>, <code>point</code>, the axes (<code>yAxis</code>, <code>xAxis</code>, <code>tick</code>, <code>axisTitle</code>), the lines (<code>reference</code>, <code>referenceLabel</code>), the empty state (<code>empty</code>, <code>emptyLabel</code>), the legend (<code>legend</code>, <code>legendItem</code>, <code>legendRipple</code>, <code>swatch</code>, <code>legendName</code>) and the tooltip (<code>tooltip</code>, <code>tooltipTitle</code>, <code>tooltipName</code>, <code>tooltipValue</code>).
      </p>
      <DocsDemo name="scatter-chart/Styling" />
    </DocsSection>

    <DocsApi component="MScatterChart" />
  </DocsPage>
</template>
