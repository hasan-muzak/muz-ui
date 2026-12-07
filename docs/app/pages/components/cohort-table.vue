<script setup lang="ts">
import { cohorts, periods } from '../../demos/cohort-table/cohorts'

const rows = cohorts(8)
</script>

<template>
  <DocsPage
    title="Cohort table"
    description="How groups that started together go on: retention, revenue and more by period."
    component="MCohortTable"
  >
    <DocsPlayground
      component="MCohortTable"
      :initial="{ rows, periods, relative: 'size', sizeLabel: 'Installs', legend: true, label: 'Retention', class: 'w-full' }"
      :hide="['rows', 'periods', 'format']"
    />

    <DocsDemo name="cohort-table/Basic" />

    <p>
      Each row is a cohort, such as the people who installed in one week, with its <code>size</code> and a value for each of the <code>periods</code> after it started. A young cohort has fewer values, so the table ends in a triangle. With <code>relative="size"</code> the values are counts and show as a share of the size; with <code>first</code>, of the first value. Without it they are shown as they are.
    </p>
    <p>
      Each value is a tile coloured from low to high. <code>scale="table"</code> compares all of them; <code>period</code> compares those of one column, as the later days are always lower and would all look the same. The first row is the mean of each period, weighted by size, so a small cohort does not count as much as a large one. The names and sizes stay at the start while the rest scrolls, and pointing at a value marks its cohort and its period.
    </p>

    <DocsSection title="What is in a tile">
      <p>
        The <code>cell</code> slot receives the <code>value</code> as given, the <code>shown</code> one and its <code>text</code>, the <code>row</code>, the <code>period</code> and the <code>heat</code> from 0 to 1. Here the share has the number of users below it.
      </p>
      <DocsDemo name="cohort-table/Cells" />
    </DocsSection>

    <DocsSection title="Any value">
      <p>
        Without <code>relative</code> it shows what it is given, written with <code>format</code>: here revenue per user, which grows with each month. <code>color</code> is that of the scale.
      </p>
      <DocsDemo name="cohort-table/Revenue" />
    </DocsSection>

    <DocsSection title="Choosing a value">
      <p>
        <code>@select</code> receives the value that was clicked, such as to show the people in it. The values are one stop of Tab: the arrows move between them, Page Up and Page Down by ten rows, Home and End to the ends of a row, and Enter chooses.
      </p>
      <DocsDemo name="cohort-table/Select" />
    </DocsSection>

    <DocsSection title="Many periods">
      <p>
        <code>maxHeight</code> scrolls up and down with the header and the means staying at the top. In a <code>flush</code> card the names line up with the title.
      </p>
      <DocsDemo name="cohort-table/Scroll" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without rows, skeletons stand in, in a triangle. Rows that are there stay, with a bar at the top. Without rows, faint tiles keep the shape behind <code>emptyText</code>, as in the other dashboard components.
      </p>
      <DocsDemo name="cohort-table/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, such as <code>th</code>, <code>label</code>, <code>cell</code> and <code>legend</code>, and those of the components inside under their names: <code>progress</code> is the bar while it loads (<code>progressBar</code>, <code>progressTrack</code>) and <code>skeleton</code> the placeholders of the first load.
      </p>
      <DocsDemo name="cohort-table/Styling" />
    </DocsSection>

    <DocsApi component="MCohortTable" />
  </DocsPage>
</template>
