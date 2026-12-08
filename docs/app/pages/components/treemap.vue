<script setup lang="ts">
const data = [
  { label: 'North America', value: 4820 },
  { label: 'Europe', value: 3140 },
  { label: 'Asia Pacific', value: 2210 },
  { label: 'Latin America', value: 690 },
  { label: 'Middle East', value: 410 },
]
</script>

<template>
  <DocsPage
    title="Treemap"
    description="Parts of a whole as boxes as large as they are, in groups: what fills a bundle, a disk or a budget."
    component="MTreemap"
  >
    <DocsPlayground
      component="MTreemap"
      :initial="{ data, label: 'Revenue', class: 'w-full' }"
      :hide="['data', 'format']"
    />

    <DocsDemo name="treemap/Basic" />

    <p>
      Each item is a box whose area is its share of the whole, laid out as close to squares as they can be, the largest first. An item with <code>children</code> is a group: its name and what it adds up to are at its top, and its children's boxes in it, in its colour. The items take the charts' colours in turn. A box writes its name and its value when there is room for them; the tooltip always has both, with the share of the whole. The treemap is one tab stop: the arrow keys read the boxes in the order of the data, <kbd>Enter</kbd> sends <code>@select</code> with the item and its group, and <code>v-model:active</code> is the key of the box that is pointed at.
    </p>

    <DocsSection title="Without groups">
      <p>
        Items without <code>children</code> are boxes alone. <code>format</code> is that of the charts: the boxes ask it with <code>'axis'</code> and the tooltip with <code>'tooltip'</code>, so the boxes can be short and the tooltip exact. <code>height</code> is that of it all.
      </p>
      <DocsDemo name="treemap/Flat" />
    </DocsSection>

    <DocsSection title="Colors">
      <p>
        An item's <code>color</code> is a colour of the theme, <code>1</code> to <code>8</code> for the charts' own, or any CSS colour. <code>radius</code> is that of the boxes.
      </p>
      <DocsDemo name="treemap/Colors" />
    </DocsSection>

    <DocsSection title="Pointing and choosing">
      <DocsDemo name="treemap/Select" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without items, made-up boxes stand in, with made-up lines in the larger ones. Without items, or when they are all nothing, there is a drawing of boxes beside <code>emptyText</code> and <code>emptyDescription</code>, or the <code>#empty</code> slot in their place; in a narrow card the drawing is above them. The drawing takes the theme's primary colour.
      </p>
      <DocsDemo name="treemap/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        The <code>#tile</code> slot replaces what a box says, with its <code>item</code>, <code>group</code>, <code>value</code>, <code>text</code> and <code>share</code>. <code>ui</code> reaches every part: <code>plot</code>, <code>group</code>, <code>groupHeader</code>, <code>groupLabel</code>, <code>groupValue</code>, <code>groupBody</code>, <code>tile</code>, <code>tileBox</code>, <code>tileLabel</code>, <code>tileValue</code>, what stands in while loading (<code>loading</code>, <code>loadingBox</code>, <code>loadingTile</code>, <code>loadingLines</code>, <code>loadingLine</code>, and <code>skeleton</code> with the skeleton's own parts under it), the drawing without items (<code>empty</code>, <code>emptyArt</code>, <code>emptyDrawing</code>, <code>emptyAccent</code>, <code>emptyBox</code>, <code>emptyLine</code>, <code>emptyLabel</code>, <code>emptyText</code>, <code>emptyDescription</code>) and the tooltip's parts as in the other charts.
      </p>
      <DocsDemo name="treemap/Styling" />
    </DocsSection>

    <DocsApi component="MTreemap" />
  </DocsPage>
</template>
