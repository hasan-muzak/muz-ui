<script setup lang="ts">
const data = [
  { name: 'Türkiye', value: 18_420 },
  { name: 'Germany', value: 9_310 },
  { name: 'United States', value: 7_280 },
  { name: 'Netherlands', value: 3_940 },
  { name: 'France', value: 2_150 },
]
</script>

<template>
  <DocsPage
    title="Donut chart"
    description="Parts of a whole, and how large each is."
    component="MDonutChart"
  >
    <DocsPlayground
      component="MDonutChart"
      :initial="{ data, label: 'Visits by country' }"
      :hide="['data', 'x', 'series', 'colors', 'format', 'active', 'hidden']"
    />

    <DocsDemo name="donut-chart/Basic" />

    <DocsSection title="Values">
      <p>
        <code>x</code> and <code>series</code> are the fields of a row, like in the other charts. <code>legend-value</code> is what is behind the names: the share, the value or both.
      </p>
      <DocsDemo name="donut-chart/Values" />
    </DocsSection>

    <DocsSection title="Thickness">
      <p>
        In percent of the radius, up to a pie. The sum in the middle is there when it has room.
      </p>
      <DocsDemo name="donut-chart/Thickness" />
    </DocsSection>

    <DocsSection title="Half">
      <p>
        For one thing out of a whole, such as what is used.
      </p>
      <DocsDemo name="donut-chart/Half" />
    </DocsSection>

    <DocsSection title="Colours">
      <p>
        In the order of the rows, or by name. By name they stay the same when the order changes.
      </p>
      <DocsDemo name="donut-chart/Colors" />
    </DocsSection>

    <DocsSection title="Many slices">
      <p>
        More than a few cannot be told apart. The smallest are one together when there are more than <code>max</code>. Rows with the same name are one slice.
      </p>
      <DocsDemo name="donut-chart/Others" />
    </DocsSection>

    <DocsSection title="In the middle">
      <p>
        Without a <code>tooltip</code> the slice that is pointed at is in the middle.
      </p>
      <DocsDemo name="donut-chart/Center" />
    </DocsSection>

    <DocsSection title="Your own middle">
      <p>
        The <code>center</code> slot has the name and the value.
      </p>
      <DocsDemo name="donut-chart/Slot" />
    </DocsSection>

    <DocsSection title="In a card">
      <p>
        The names go below when there is no room beside the donut.
      </p>
      <DocsDemo name="donut-chart/InCard" />
    </DocsSection>

    <DocsSection title="Empty and loading">
      <p>
        While <code>loading</code>, what is there stays.
      </p>
      <DocsDemo name="donut-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>plot</code>, <code>canvas</code>, <code>slice</code>, the middle (<code>center</code>, <code>centerValue</code>, <code>centerLabel</code>), the empty state (<code>emptyShape</code>, <code>emptyLabel</code>), the legend (<code>legend</code>, <code>legendItem</code>, <code>swatch</code>, <code>legendName</code>, <code>legendValue</code>) and the tooltip (<code>tooltip</code>, <code>tooltipTitle</code>, <code>tooltipName</code>, <code>tooltipValue</code>, <code>tooltipTotal</code>), and <code>legendShare</code> and <code>legendRow</code> in a legend beside it.
      </p>
      <DocsDemo name="donut-chart/Styling" />
    </DocsSection>

    <DocsApi component="MDonutChart" />
  </DocsPage>
</template>
