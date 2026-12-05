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
        Without <code>filled</code> there are only lines. A series can be <code>dashed</code> and have its own <code>width</code>.
      </p>
      <DocsDemo name="radar-chart/Lines" />
    </DocsSection>

    <DocsSection title="Empty and loading">
      <p>
        While <code>loading</code>, what is there stays.
      </p>
      <DocsDemo name="radar-chart/States" />
    </DocsSection>

    <DocsApi component="MRadarChart" />
  </DocsPage>
</template>
