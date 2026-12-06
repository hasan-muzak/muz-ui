<script setup lang="ts">
import { brands } from '~/demos/logo-cloud/brands'
</script>

<template>
  <DocsPage
    title="Logo cloud"
    description="Customers, partners and backers: a row after a label, cells, case studies, or a marquee that never ends. Grey until the pointer is on a logo."
    component="MLogoCloud"
  >
    <DocsPlayground
      component="MLogoCloud"
      :initial="{ items: brands, label: 'Trusted by teams at', class: 'w-full' }"
      :hide="['items']"
    />

    <p>
      A logo is one we ship by name, an SVG as markup (as icones.js.org copies it), <code>{ viewBox, body }</code>, or a picture (<code>src</code>). Without one the name is written out. The name is always there for screen readers. Logos are grey and quiet until the pointer or focus is on them (<code>monochrome</code>); a logo drawn in <code>currentColor</code> follows the text in the dark. <code>height</code> evens out wide and square logos. The brands on this page are made up.
    </p>
    <DocsDemo name="logo-cloud/Row" />

    <DocsSection title="Looks">
      <p>
        The same five looks as every landing block: <code>lined</code>, <code>plain</code>, <code>cards</code>, <code>contrast</code> and <code>soft</code>.
      </p>
      <DocsDemo name="logo-cloud/Looks" />
    </DocsSection>

    <DocsSection title="Marquee">
      <p>
        <code>marquee</code> moves the logos in a loop: two copies on one track, the second hidden from screen readers and inert, so the loop has no seam and nothing is read or reached twice. It stops under the pointer and while focus is inside. <code>rows</code> deals the logos among several rows that move in turns the other way, <code>duration</code> is the seconds for one pass and <code>gap</code> the space between logos; <code>fade</code> softens the ends. With <code>disable-animation</code>, or when the reader asked for less motion (in CSS, so before the page is hydrated too), it is a still, wrapped row.
      </p>
      <DocsDemo name="logo-cloud/Marquee" />
    </DocsSection>

    <DocsSection title="Grid">
      <p>
        <code>layout="grid"</code> puts the logos in cells, <code>columns</code> on a wide container. The <code>after</code> slot adds one more cell, for an invitation. A logo with a <code>link</code> is a link, with an arrow on hover.
      </p>
      <DocsDemo name="logo-cloud/Grid" />
    </DocsSection>

    <DocsSection title="Case studies">
      <p>
        <code>layout="list"</code> shows the name and a line of each (<code>description</code>), and the whole cell is the link to the story.
      </p>
      <DocsDemo name="logo-cloud/Stories" />
    </DocsSection>

    <DocsApi component="MLogoCloud" />
  </DocsPage>
</template>
