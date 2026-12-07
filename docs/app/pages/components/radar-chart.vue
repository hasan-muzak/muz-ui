<script setup lang="ts">
const data = [
  { skill: 'Speed', now: 86, before: 64 },
  { skill: 'Security', now: 78, before: 72 },
  { skill: 'Accessibility', now: 92, before: 58 },
  { skill: 'Search', now: 69, before: 74 },
  { skill: 'Best practices', now: 83, before: 66 },
  { skill: 'Privacy', now: 74, before: 51 },
]
const series = ['now', 'before']
</script>

<template>
  <DocsPage
    title="Radar chart"
    description="Things compared in several ways at once."
    component="MRadarChart"
  >
    <DocsPlayground
      component="MRadarChart"
      :initial="{ data, x: 'skill', series, max: 100, label: 'Scores' }"
      :hide="['data', 'x', 'series', 'format', 'xFormat', 'active', 'hidden']"
    />

    <DocsDemo name="radar-chart/Basic" />

    <DocsSection title="Comparing">
      <p>
        Two or three at most, as they lie over each other. All rows have to be measured the same way, such as from 0 to 100.
      </p>
      <DocsDemo name="radar-chart/Compare" />
    </DocsSection>

    <DocsSection title="Grid">
      <p>
        <code>y-axis</code> shows the values of the lines.
      </p>
      <DocsDemo name="radar-chart/Grid" />
    </DocsSection>

    <DocsSection title="Lines">
      <p>
        With <code>ui: { line: 'fill-none' }</code> there are only lines. A series can be <code>dashed</code> and have its own <code>width</code>.
      </p>
      <DocsDemo name="radar-chart/Lines" />
    </DocsSection>

    <DocsSection title="Empty and loading">
      <p>
        While <code>loading</code>, what is there stays.
      </p>
      <DocsDemo name="radar-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>frame</code>, <code>plot</code>, <code>canvas</code>, <code>grid</code> (the web), <code>cursor</code>, <code>marks</code>, <code>line</code>, <code>dot</code>, the values and names (<code>yAxis</code>, <code>xAxis</code>), the empty state (<code>empty</code>, <code>ghost</code>, <code>emptyLabel</code>), the legend (<code>legend</code>, <code>legendItem</code>, <code>swatch</code>, <code>legendName</code>, <code>legendValue</code>) and the tooltip (<code>tooltip</code>, <code>tooltipTitle</code>, <code>tooltipName</code>, <code>tooltipValue</code>, <code>tooltipTotal</code>).
      </p>
      <DocsDemo name="radar-chart/Styling" />
    </DocsSection>

    <DocsApi component="MRadarChart" />
  </DocsPage>
</template>
