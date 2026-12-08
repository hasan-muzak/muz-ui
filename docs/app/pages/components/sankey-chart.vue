<script setup lang="ts">
const links = [
  { source: 'Search', target: 'Landing page', value: 4200 },
  { source: 'Social', target: 'Landing page', value: 1800 },
  { source: 'Landing page', target: 'Signed up', value: 1500 },
  { source: 'Landing page', target: 'Left', value: 4500 },
]
</script>

<template>
  <DocsPage
    title="Sankey chart"
    description="How much flows from what to what: where visitors come from and go, where money comes in and goes out."
    component="MSankeyChart"
  >
    <DocsPlayground
      component="MSankeyChart"
      :initial="{ links, label: 'Visitors', class: 'w-full' }"
      :hide="['links', 'nodes', 'format']"
    />

    <DocsDemo name="sankey-chart/Basic" />

    <p>
      Each link is a band from its <code>source</code> to its <code>target</code>, as thick as its <code>value</code>, and each node a bar as high as what goes through it. A node stands in the column after the furthest of the nodes that flow into it, and one that nothing leaves stands at the end. Each column is ordered so that the bands cross as little as they can. A link that would go back, in a loop, is left out. Pointing at a node lights its links, and pointing at a link its two nodes; the tooltip of a link has the share of its source that goes along it. The chart is one tab stop: the arrow keys read the nodes and then the links, <kbd>Enter</kbd> sends <code>@select</code> with the node or the link, and <code>v-model:active</code> is the key of a node, or <code>source→target</code> for a link.
    </p>

    <DocsSection title="Nodes and colours">
      <p>
        The links name the nodes by their keys. <code>nodes</code> gives them a <code>label</code> and a <code>color</code>, and the order to colour the others in, which take the charts' colours in turn. <code>linkColor</code> paints a link in the colour of the node it leaves (<code>source</code>), the one it reaches (<code>target</code>) or a quiet grey (<code>neutral</code>). <code>format</code> is that of the charts: the names ask it with <code>'axis'</code> and the tooltip with <code>'tooltip'</code>.
      </p>
      <DocsDemo name="sankey-chart/Nodes" />
    </DocsSection>

    <DocsSection title="Layout">
      <p>
        <code>nodeWidth</code> is how wide a node is and <code>nodeGap</code> the space between the nodes of a column, in pixels. <code>height</code> is that of the drawing, <code>size</code> that of the text, and <code>showValues</code> writes the value beside each name.
      </p>
      <DocsDemo name="sankey-chart/Layout" />
    </DocsSection>

    <DocsSection title="Pointing and choosing">
      <DocsDemo name="sankey-chart/Select" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without links, columns of made-up nodes stand in, with faint flows between them. Without links there is a drawing of a flow beside <code>emptyText</code> and <code>emptyDescription</code>, or the <code>#empty</code> slot in their place; in a narrow card the drawing is above them. The drawing takes the theme's primary colour.
      </p>
      <DocsDemo name="sankey-chart/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        The <code>#label</code> slot replaces what is beside a node, with its <code>node</code>, <code>value</code> and <code>text</code>. <code>ui</code> reaches every part: <code>plot</code>, <code>svg</code>, <code>link</code>, <code>node</code>, <code>label</code>, <code>labelName</code>, <code>labelValue</code>, what stands in while loading (<code>loading</code>, <code>loadingFlows</code>, <code>loadingFlow</code>, <code>loadingColumn</code>, <code>loadingNode</code>, <code>loadingTile</code>, <code>loadingLines</code>, <code>loadingLine</code>, and <code>skeleton</code> with the skeleton's own parts under it), the drawing without links (<code>empty</code>, <code>emptyArt</code>, <code>emptySource</code>, <code>emptyRibbon</code>, <code>emptyRibbonBack</code>, <code>emptyNode</code>, <code>emptyLabel</code>, <code>emptyText</code>, <code>emptyDescription</code>) and the tooltip's parts as in the other charts.
      </p>
      <DocsDemo name="sankey-chart/Styling" />
    </DocsSection>

    <DocsApi component="MSankeyChart" />
  </DocsPage>
</template>
