<script setup lang="ts">
import { commits } from '../../demos/contribution-graph/commits'

const data = commits()
</script>

<template>
  <DocsPage
    title="Contribution graph"
    description="A year of days in weeks, each as strong as how much happened on it, as GitHub shows commits."
    component="MContributionGraph"
  >
    <DocsPlayground
      component="MContributionGraph"
      :initial="{ data, label: 'Commits in the last year' }"
      :hide="['data', 'x', 'value', 'format', 'thresholds']"
    />

    <p>
      Each row of <code>data</code> has a day in <code>date</code> and a value in <code>count</code>; <code>x</code> and <code>value</code> name other fields. Rows on the same day add up, so events can be given as they are. A day is text such as <code>2026-12-07</code>, also with a time, or a <code>Date</code> by its UTC day, so no time zone moves it.
    </p>
    <p>
      It shows a year up to the last day of the data, or from <code>from</code> to <code>to</code>. It never reads today's date, as the server and the browser could disagree on it. Give <code>to</code> to end on a day without data. The <code>summary</code> slot gets the total.
    </p>
    <DocsDemo name="contribution-graph/Basic" />

    <DocsSection title="Levels">
      <p>
        A day with nothing is grey, and the rest are in <code>levels</code> colours, 4 by default, each used for about as many days, as GitHub does, so a few very busy days do not leave the others pale. <code>thresholds</code> gives the least value of each colour instead. <code>less-label</code> and <code>more-label</code> name the ends of the legend.
      </p>
      <DocsDemo name="contribution-graph/Levels" />
    </DocsSection>

    <DocsSection title="A calendar year">
      <p>
        <code>from</code> and <code>to</code> set the days. Weeks begin on the language's first day, or on <code>first-day</code>; 1 is Monday.
      </p>
      <DocsDemo name="contribution-graph/Range" />
    </DocsSection>

    <DocsSection title="Choosing a day">
      <p>
        The days are walked with the arrow keys: left and right go a week, up and down a day. A click or Enter sends <code>select</code> with the day, its value and its rows.
      </p>
      <DocsDemo name="contribution-graph/Select" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <DocsDemo name="contribution-graph/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        It is drawn with the parts of the heatmap chart: <code>ui</code> reaches <code>summary</code>, <code>body</code>, <code>plot</code>, <code>tile</code>, <code>xAxis</code> (the months), <code>yAxis</code> (the days), <code>legend</code>, <code>legendTile</code>, <code>legendLow</code>, <code>legendHigh</code>, <code>empty</code> and the tooltip's parts.
      </p>
      <DocsDemo name="contribution-graph/Styling" />
    </DocsSection>

    <DocsApi component="MContributionGraph" />
  </DocsPage>
</template>
