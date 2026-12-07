<script setup lang="ts">
const data = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].flatMap((day, d) => [9, 12, 15, 18].map((hour, h) => ({ day, hour, value: (d * 4 + h * 7) % 11 * 30 + 40 })))
</script>

<template>
  <DocsPage
    title="Heatmap chart"
    description="A value for two things at once, such as the hour and the day, as tiles from faint to full."
    component="MHeatmapChart"
  >
    <DocsPlayground
      component="MHeatmapChart"
      :initial="{ data, x: 'hour', y: 'day', label: 'Requests by hour and day' }"
      :hide="['data', 'x', 'y', 'value', 'xValues', 'yValues', 'xFormat', 'yFormat', 'format', 'active']"
    />

    <p>
      Each row of <code>data</code> is a tile: <code>x</code> is its column, <code>y</code> its row and <code>value</code> how strong its colour is. Rows with the same two add up, so events can be given as they are. Use it for where something is: when the traffic comes, which plans are used where. For how much over time a line or bar chart reads better.
    </p>
    <p>
      Columns and rows are in the order they are first seen. <code>x-values</code> and <code>y-values</code> give them all, in order, also those without data: an hour with no requests is still there, fainter than a 0. <code>ticks</code> is how many names an axis has room for.
    </p>
    <DocsDemo name="heatmap-chart/Basic" />

    <DocsSection title="Above and below">
      <p>
        With a <code>center</code>, such as no change, values above it are <code>color</code> and below it <code>color-below</code>, and both sides go as far, so the same distance is the same colour.
      </p>
      <DocsDemo name="heatmap-chart/Center" />
    </DocsSection>

    <DocsSection title="Steps">
      <p>
        A smooth scale shows every difference, <code>steps</code> makes a few that are easier to tell apart and to find in the legend. <code>min</code> and <code>max</code> fix where the colours begin and end, so two heatmaps can be compared.
      </p>
      <DocsDemo name="heatmap-chart/Steps" />
    </DocsSection>

    <DocsSection title="Values in the tiles">
      <p>
        For a few large tiles, <code>show-values</code> writes them in. <code>cell-height</code> sets the height of a row; without it the tiles are square.
      </p>
      <DocsDemo name="heatmap-chart/Values" />
    </DocsSection>

    <DocsSection title="A calendar">
      <p>
        Weeks as columns and days as rows. The formats name only the first week of a month and every other day.
      </p>
      <DocsDemo name="heatmap-chart/Calendar" />
    </DocsSection>

    <DocsSection title="Choosing a tile">
      <p>
        The tiles are walked with the arrow keys, a row with Home and End and a column with Page Up and Page Down. A click or Enter sends <code>select</code> with the tile.
      </p>
      <DocsDemo name="heatmap-chart/Select" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        Faint tiles keep the shape while the data is on its way, and behind <code>empty-text</code> when there is none.
      </p>
      <DocsDemo name="heatmap-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>body</code>, <code>plot</code>, <code>tile</code>, the names (<code>yAxis</code>, <code>xAxis</code>), the empty state (<code>empty</code>, <code>emptyLabel</code>), the scale (<code>legend</code>, <code>legendLow</code>, <code>legendHigh</code>, <code>legendTile</code>) and the tooltip (<code>tooltip</code>, <code>tooltipTitle</code>, <code>tooltipValue</code>…).
      </p>
      <DocsDemo name="heatmap-chart/Styling" />
    </DocsSection>

    <DocsApi component="MHeatmapChart" />
  </DocsPage>
</template>
