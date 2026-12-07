<script setup lang="ts">
const start = Date.parse('2026-12-05T13:00:00Z')
const data = Array.from({ length: 120 }, (_, minute) => ({
  time: start + minute * 60_000,
  info: Math.max(0, Math.round(26 + 20 * Math.sin(minute / 16) + minute * 37 % 13)),
  error: minute > 64 && minute < 82
    ? 8 + minute * 5 % 11
    : Number(minute % 19 === 0),
}))
const series = [
  { key: 'error', name: 'Error', color: 'error' },
  {
    key: 'info',
    name: 'Info',
    color: 'primary',
    tonal: true,
  },
]
</script>

<template>
  <DocsPage
    title="Histogram"
    description="When things happened, such as logs, and the part of it to look at."
    component="MHistogram"
  >
    <DocsPlayground
      component="MHistogram"
      :initial="{ data, series, label: 'Logs' }"
      :hide="['data', 'x', 'series', 'by', 'format', 'range', 'hidden', 'min', 'max', 'viewing']"
    />

    <DocsDemo name="histogram/Basic" />

    <DocsSection title="With a list of logs">
      <p>
        In a card, <code>MHistogramControls</code> puts the buttons in its header. <code>viewing</code> shows which part of it the list is at: scroll it. Click a bar to go there.
      </p>
      <DocsDemo name="histogram/Logs" />
    </DocsSection>

    <DocsSection title="Live">
      <p>
        With <code>live</code> it moves on with the clock. It waits while you point at a bar, and ends when you go back or choose a part. Zooming only changes how long it looks back.
      </p>
      <DocsDemo name="histogram/Live" />
    </DocsSection>

    <DocsSection title="Choosing a range">
      <p>
        Drag one of the handles, or across the bars. The arrows move by half of what is shown, the buttons zoom. All of them change <code>range</code>, which is all that has to be loaded again. <code>min</code> and <code>max</code> are how far it can go. If your server counts, <code>histogramInterval(range)</code> says in which steps.
      </p>
      <DocsDemo name="histogram/Range" />
    </DocsSection>

    <DocsSection title="Severities">
      <p>
        What matters goes first, so that it begins at the line and can be compared. A <code>tonal</code> series steps back behind it.
      </p>
      <DocsDemo name="histogram/Levels" />
    </DocsSection>

    <DocsSection title="Single events">
      <p>
        Without <code>series</code> each row is one event, and they are counted here. With <code>by</code> a field says which series a row belongs to. The time of a bar follows the range, or is what you give as <code>interval</code>.
      </p>
      <DocsDemo name="histogram/Events" />
    </DocsSection>

    <DocsSection title="Time zone">
      <p>
        It is <code>UTC</code> when not set, as the server does not know where someone is. Bars of hours and days begin with those of the zone. Times without a zone are shown as they are.
      </p>
      <DocsDemo name="histogram/Zone" />
    </DocsSection>

    <DocsSection title="Only to look at">
      <DocsDemo name="histogram/Readonly" />
    </DocsSection>

    <DocsSection title="Empty and loading">
      <p>
        While <code>loading</code>, what is there stays. Without anything there are pale bars.
      </p>
      <DocsDemo name="histogram/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: the bars (<code>plot</code>, <code>track</code>, <code>bar</code>, <code>segment</code>, <code>grid</code>, <code>cursor</code>), the band with the times (<code>strip</code>, <code>ticks</code>, <code>tick</code>, <code>tickLabel</code>), the handles (<code>handle</code>, <code>handleLine</code>, <code>handleKnob</code>, <code>handleLabel</code>), <code>marker</code>, <code>grip</code>, the legend and the tooltip as a chart has them, the dot of <code>live</code> (<code>pulse</code>), the arrows' parts under <code>pan</code> (<code>panIcon</code>) and the buttons of <code>controls</code> under it (<code>controlsZoomIn</code>, <code>controlsPulse</code>).
      </p>
      <DocsDemo name="histogram/Styling" />
    </DocsSection>

    <DocsApi component="MHistogram" />
    <DocsApi component="MHistogramControls" secondary />
  </DocsPage>
</template>
