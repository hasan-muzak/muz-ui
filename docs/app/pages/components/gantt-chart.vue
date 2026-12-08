<script setup lang="ts">
const tasks = [
  {
    key: 'design',
    label: 'Design',
    start: '2026-12-01',
    end: '2026-12-07',
    progress: 1,
  },
  {
    key: 'build',
    label: 'Build',
    start: '2026-12-08',
    end: '2026-12-18',
    progress: 0.4,
    dependsOn: ['design'],
  },
  {
    key: 'test',
    label: 'Test',
    start: '2026-12-16',
    end: '2026-12-23',
    dependsOn: ['build'],
  },
  {
    key: 'launch',
    label: 'Launch',
    start: '2026-12-28',
    milestone: true,
    dependsOn: ['test'],
  },
]
</script>

<template>
  <DocsPage
    title="Gantt chart"
    description="Tasks on a timeline: when each starts and ends, how far it is, and what waits for it."
    component="MGanttChart"
  >
    <DocsPlayground
      component="MGanttChart"
      :initial="{ tasks, label: 'Plan', today: '2026-12-08', class: 'w-full' }"
      :hide="['tasks']"
    />

    <DocsDemo name="gantt-chart/Basic" />

    <p>
      Each task is a row with its name, and a bar from its <code>start</code> to the end of its <code>end</code>, filled as far as its <code>progress</code>. A <code>milestone</code> is a diamond on its day. Tasks with the same <code>group</code> are below its name, with a line from the first day of them to the last. <code>dependsOn</code> lists the keys of the tasks that must end first: an arrow comes from each. Days are text such as <code>2026-12-07</code>, or <code>Date</code>s by their UTC day. <code>today</code> draws a line at a day: it is not read from the clock, because the server and the browser can be on different days. Pointing at a task steps the others back and opens the tooltip with its days and what is done. The chart is one tab stop: the arrows up and down read the tasks, <kbd>Enter</kbd> sends <code>@select</code>, and <code>v-model:active</code> is the key of the task that is pointed at.
    </p>

    <DocsSection title="Scale">
      <p>
        The timeline goes from the first task to the last, or from <code>from</code> to <code>to</code>, day by day up to five weeks, week by week up to about seven months and month by month beyond. <code>scale</code> chooses it, and weeks begin on <code>firstDay</code>, the language's by default. Each step keeps a width, so a long plan scrolls sideways while the names stay. <code>labelWidth</code> is the width of the names, and <code>size</code> the height of the rows and the text; in an <code>MCard</code> it takes the card's.
      </p>
      <DocsDemo name="gantt-chart/Scales" />
    </DocsSection>

    <DocsSection title="Pointing and choosing">
      <DocsDemo name="gantt-chart/Select" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without tasks, a made-up scale and <code>placeholderRows</code> made-up rows stand in, laid out as the chart will be: names, bars and a milestone, with faint lines down from the dates. Without tasks there is a faint drawing of a small gantt chart, with dates, bars, arrows and today, beside <code>emptyText</code> and <code>emptyDescription</code>, or the <code>#empty</code> slot in their place; in a narrow card the drawing is above them.
      </p>
      <DocsDemo name="gantt-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        The <code>#label</code> slot replaces the name of a task and <code>#group</code> that of a group. <code>ui</code> reaches every part: <code>scroll</code>, <code>plot</code>, <code>corner</code>, <code>scale</code>, <code>periods</code>, <code>period</code>, <code>ticks</code>, <code>tick</code>, <code>groupLabel</code>, <code>groupRow</code>, <code>groupBar</code>, <code>label</code>, <code>row</code>, <code>bar</code>, <code>progress</code>, <code>milestone</code>, <code>canvas</code>, <code>line</code>, <code>today</code>, <code>links</code>, <code>link</code>, <code>arrow</code>, what stands in while loading (<code>loading</code>, <code>loadingCorner</code>, <code>loadingScale</code>, <code>loadingTick</code>, <code>loadingGrid</code>, <code>loadingGridLine</code>, <code>loadingRow</code>, <code>loadingName</code>, <code>loadingLine</code>, <code>loadingTrack</code>, <code>loadingBar</code>, <code>loadingMilestone</code>, and <code>skeleton</code> with the skeleton's own parts under it), the drawing without tasks (<code>empty</code>, <code>emptyArt</code>, <code>emptyDrawing</code>, <code>emptyPanel</code>, <code>emptyRule</code>, <code>emptyGridLine</code>, <code>emptyToday</code>, <code>emptyArrow</code>, <code>emptyAccent</code>, <code>emptyBar</code>, <code>emptyLine</code>, <code>emptyLink</code>, <code>emptyLabel</code>, <code>emptyText</code>, <code>emptyDescription</code>) and the tooltip's parts as in the other charts.
      </p>
      <DocsDemo name="gantt-chart/Styling" />
    </DocsSection>

    <DocsApi component="MGanttChart" />
  </DocsPage>
</template>
