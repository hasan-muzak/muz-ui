<script setup lang="ts">
const items = [
  { label: 'Photos', value: 182 },
  { label: 'Apps', value: 96 },
  { label: 'Mail', value: 41 },
]
</script>

<template>
  <DocsPage
    title="Category bar"
    description="One bar in the parts of a whole: a quota, a budget, a disk by kind of file, a score in its bands."
    component="MCategoryBar"
  >
    <DocsPlayground
      component="MCategoryBar"
      :initial="{ items, max: 512, legend: true, label: 'Storage', class: 'w-80' }"
      :hide="['items', 'marker', 'format']"
    />

    <DocsDemo name="category-bar/Basic" />

    <p>
      Each item is a part of the bar as large as its value, in the order they are given, with a small gap between them. They take the charts' colours in order, as the slices of a donut do, or their own <code>color</code>: a colour of the theme, <code>1</code> to <code>8</code> for the charts' own, or any CSS colour. Pointing at a part steps the others back and opens its tooltip with the name, the value and the share. The bar is one tab stop: the arrow keys, <kbd>Home</kbd> and <kbd>End</kbd> move between the parts, and each opens its tooltip. A screen reader reads the parts as a list, each with its value and share; <code>label</code> names the bar.
    </p>

    <DocsSection title="The rest of a whole">
      <p>
        Without <code>max</code> the parts fill the bar. With it they are shares of <code>max</code>, and the rest of the bar is the empty track, such as the free space of a disk. <code>restLabel</code> makes the rest a part of its own, with a tooltip and an entry in the legend. A <code>max</code> below the sum of the values is not taken, so the parts are never cut off.
      </p>
      <DocsDemo name="category-bar/Max" />
    </DocsSection>

    <DocsSection title="Marker">
      <p>
        <code>marker</code> points at a value from above the bar, such as a score in its bands or the limit an alert is sent at. Its <code>label</code> is said in its tooltip before the value, and it is reached with <kbd>Tab</kbd> as well.
      </p>
      <DocsDemo name="category-bar/Marker" />
    </DocsSection>

    <DocsSection title="Legend">
      <p>
        <code>legend</code> puts the names below the bar, with the share of each, its value with <code>legendValue="value"</code>, both, or neither. Pointing at a name steps the other parts back. <code>v-model:active</code> is the key of the part that is pointed at, in the bar or in the legend.
      </p>
      <DocsDemo name="category-bar/Legend" />
    </DocsSection>

    <DocsSection title="Ticks">
      <p>
        <code>ticks</code> writes values below the bar: at the start, at the end of every part and at the end, or at the values given. The first and the last are flush with the ends of the bar.
      </p>
      <DocsDemo name="category-bar/Ticks" />
    </DocsSection>

    <DocsSection title="Format">
      <p>
        <code>format</code> is that of the charts: options for <code>Intl.NumberFormat</code>, or a function. The ticks ask it with <code>'axis'</code>, the tooltip, the legend and the marker with <code>'tooltip'</code>, so the axis can be short and the rest exact.
      </p>
      <DocsDemo name="category-bar/Format" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> is the height of the bar and the size of its text, from <code>xs</code> to <code>xl</code>. In an <code>MCard</code> it takes the card's. <code>radius</code> is that of the ends of the bar.
      </p>
      <DocsDemo name="category-bar/Sizes" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without values a skeleton stands in for the bar. Without values the bar is an empty track with <code>emptyText</code> below it, or the <code>#empty</code> slot.
      </p>
      <DocsDemo name="category-bar/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>bar</code>, <code>part</code>, <code>rest</code>, the marker (<code>markerTrack</code>, <code>marker</code>, <code>markerIcon</code>), <code>ticks</code> and <code>tick</code>, the legend (<code>legend</code>, <code>legendItem</code>, <code>swatch</code>, <code>legendName</code>, <code>legendValue</code>, <code>legendShare</code>), what the tooltip says (<code>tip</code>, <code>tipSwatch</code>, <code>tipLabel</code>, <code>tipValue</code>, <code>tipShare</code>), <code>emptyText</code> and <code>skeleton</code>. The tooltips are under <code>tooltip</code> and <code>markerTooltip</code> (<code>tooltipArrow</code>), the skeleton's own parts under <code>skeleton</code> (<code>skeletonBar</code>). An item's own <code>ui</code> reaches its part and its entry in the legend, and wins over the bar's.
      </p>
      <DocsDemo name="category-bar/Styling" />
    </DocsSection>

    <DocsApi component="MCategoryBar" />
  </DocsPage>
</template>
