<script setup lang="ts">
import { features } from '~/demos/feature-grid/features'
</script>

<template>
  <DocsPage
    title="Feature grid"
    description="What a product does, in cells: a grid, a bento of cells that span, rows with media beside them, or a list with icons. Five looks, from lines to tinted cards."
    component="MFeatureGrid"
  >
    <DocsPlayground
      component="MFeatureGrid"
      :initial="{ items: features, title: 'Everything a service needs', class: 'w-full' }"
      :hide="['items', 'messages']"
    />

    <p>
      A block of a landing page. It goes in a section of the page's frame, which draws the rails at the sides; the block draws only the lines between its own cells, in the frame's colour (<code>--mz-frame-line</code>, the theme's quiet outline without a frame). Small marks sit where those lines cross. They are measured after mounting, as only the browser knows where a cell that spans rows ends, so the server sends the lines without them.
    </p>
    <DocsDemo name="feature-grid/Grid" />

    <DocsSection title="Looks">
      <p>
        <code>look</code> is the same five words on every landing block, and the frame sets it for all of them at once: <code>lined</code> cells between lines, <code>plain</code> whitespace only, <code>cards</code> floating cards, <code>contrast</code> a dark band, <code>soft</code> tinted cards with pills and gradient icons in the <code>color</code>. A block's own <code>look</code> wins over the frame's.
      </p>
      <DocsDemo name="feature-grid/Looks" />
    </DocsSection>

    <DocsSection title="Bento">
      <p>
        <code>layout="bento"</code> lets a feature span columns (<code>colSpan</code>) and rows (<code>rowSpan</code>); the grid fills the holes. The <code>media</code> slot draws anything under the text: a screenshot, a chart, a code block. A <code>featured</code> cell is dark, or light in the dark band of <code>contrast</code>.
      </p>
      <DocsDemo name="feature-grid/Bento" />
    </DocsSection>

    <DocsSection title="Rows">
      <p>
        <code>layout="rows"</code> gives each feature a row with its media beside it, every other row the other way round. Under 48rem of its own width the media goes below the text.
      </p>
      <DocsDemo name="feature-grid/Rows" />
    </DocsSection>

    <DocsSection title="List">
      <p>
        <code>layout="list"</code> puts the icon beside the text, for many small features.
      </p>
      <DocsDemo name="feature-grid/List" />
    </DocsSection>

    <DocsSection title="Showcase">
      <p>
        <code>layout="showcase"</code> lists the features as tabs beside one large panel. The open feature shows its description and link under its title, and the panel shows its <code>media</code>. They are tabs for a keyboard and a screen reader: the arrow keys move between them. <code>v-model:active</code> has the index of the open one.
      </p>
      <DocsDemo name="feature-grid/Showcase" />
    </DocsSection>

    <DocsSection title="A picture with a caption">
      <p>
        <code>media-placement="between"</code> puts the media between a cell's title and its description, and <code>item-size="lg"</code> sets the titles in the display font. With six <code>columns</code> a bento divides into two cells of three above three cells of two.
      </p>
      <DocsDemo name="feature-grid/Caption" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        The features are a list, each title a heading one level below the block's (<code>level</code>, <code>item-level</code>). <code>inline</code> keeps the heading and runs it into the description. Icons, marks and media without <code>imageAlt</code> are hidden from screen readers.
      </p>
    </DocsSection>

    <DocsApi component="MFeatureGrid" />
  </DocsPage>
</template>
