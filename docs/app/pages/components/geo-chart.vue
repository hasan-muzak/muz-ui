<script setup lang="ts">
import { MCodeBlock } from '@badelellc/ui/code'
import { world } from '@badelellc/ui/geo'
import { visitors } from '~/demos/geo-chart/visitors'

/** Not reactive: the playground would otherwise watch every point of the world. */
const geo = markRaw(world)

const setup = `import { world } from '@badelellc/ui/geo'`
</script>

<template>
  <DocsPage
    title="Geo chart"
    description="A value for each country, or each region of one, as a map from faint to full."
    component="MGeoChart"
  >
    <DocsPlayground
      component="MGeoChart"
      :initial="{ geo, data: visitors, dataKey: 'country', value: 'visitors', name: 'Visitors', label: 'Visitors by country' }"
      :hide="['geo', 'data', 'dataKey', 'value', 'featureKey', 'featureName', 'format', 'selected', 'active']"
    />

    <p>
      Each row of <code>data</code> colours a place: <code>data-key</code> is the field with the place, <code>value</code> the field with how much. Rows of the same place add up, so events can be given as they are. Use it for where something comes from: visitors, orders, requests. For how many exactly a list reads better, and the two go together (below).
    </p>
    <p>
      The world is a separate import, <code>@badelellc/ui/geo</code>, so it is only in the apps that show it: about 25 KB compressed, countries from <a href="https://www.naturalearthdata.com" class="text-primary underline">Natural Earth</a>, which is public domain. Each country has its ISO 3166-1 alpha-2 code as <code>id</code>, and <code>iso_a2</code>, <code>iso_a3</code> and <code>iso_n3</code>; <code>feature-key</code> says which one the data has. Keys are compared without case. Antarctica is left out and can be added from the same import.
    </p>
    <MCodeBlock :code="setup" lang="ts" />
    <DocsDemo name="geo-chart/Basic" />

    <DocsSection title="With a list">
      <p>
        A map shows where, a bar list how many. Give both the same <code>v-model:active</code> and pointing at a country in one marks it in the other. A container query puts the list beside the map where the card is wide and below it where it is not, so the card fits a dashboard column and a phone.
      </p>
      <DocsDemo name="geo-chart/Card" />
    </DocsSection>

    <DocsSection title="Your own regions">
      <p>
        <code>geo</code> takes any GeoJSON <code>FeatureCollection</code>, such as the states of one country from the app's own file. Outlines may go either way round. The map is fitted to the box: the world in Equal Earth, a part of it in an equal-area view from above its middle, so a country is neither stretched nor sheared. <code>projection</code> picks another, or takes a projection of d3-geo such as <code>geoAlbersUsa()</code>.
      </p>
      <DocsDemo name="geo-chart/Regions" />
    </DocsSection>

    <DocsSection title="Scale and legend">
      <p>
        Colour goes from faint to full in one hue, <code>color</code>, and a place without a value is grey, so it is not taken for a small one. Web traffic is mostly a few countries and a long tail, where a linear scale leaves most of the map pale: <code>scale="log"</code> spreads the tail, and <code>quantile</code> puts as many countries in each step. <code>steps</code> makes a few colours that are easier to find in the legend, which then writes where each begins. <code>min</code> and <code>max</code> fix the ends, so two maps can be compared.
      </p>
      <DocsDemo name="geo-chart/Legend" />
    </DocsSection>

    <DocsSection title="Choosing a place">
      <p>
        The map is one stop of Tab. The arrow keys go through the places from the largest value, as a list of them does; a click or Enter sends <code>select</code> with the place. <code>selected</code> outlines one or more, such as the country a dashboard is filtered to.
      </p>
      <DocsDemo name="geo-chart/Select" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        The map stays while the data is on its way, and is grey behind <code>empty-text</code> when there is none. Zooming and panning are left out on purpose: a dashboard map is read at a glance, and a closer look is a map of the regions.
      </p>
      <DocsDemo name="geo-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>plot</code>, <code>map</code>, <code>region</code>, <code>regionMark</code>, <code>regionHalo</code>, the empty state, the key (<code>legend</code>, <code>legendMissing</code>, <code>missingSwatch</code>, <code>legendScale</code>, <code>ramp</code>, <code>rampMark</code>, <code>rampLabels</code>, <code>legendSteps</code>, <code>legendTile</code>, <code>stepLabels</code>, <code>stepLabel</code>) and the tooltip.
      </p>
      <DocsDemo name="geo-chart/Styling" />
    </DocsSection>

    <DocsApi component="MGeoChart" />
  </DocsPage>
</template>
