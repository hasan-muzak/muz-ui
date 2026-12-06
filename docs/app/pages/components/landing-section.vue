<template>
  <DocsPage
    title="Landing section"
    description="A band of a landing page, with lines at its edges, a pattern behind it and an optional grid of cells."
    component="MLandingSection"
  >
    <DocsPlayground
      component="MLandingSection"
      :initial="{ columns: 3, class: 'w-full border border-outline-variant' }"
      :slots="{ default: '<p>One</p><p>Two</p><p>Three</p>' }"
    />

    <p>
      A section is a band as wide as the window. Its content is in the column between the rails; <code>bleed</code> takes it to the edges. <code>pad</code> is the space above and below in steps of <code>--mz-section-pad</code>, and <code>divider</code> which edges have a line. A section takes the look, the mark and the rails of its frame.
    </p>

    <DocsSection title="Cells">
      <p>
        <code>columns</code> makes the content a grid and each child a cell, fewer columns on a narrow page. In <code>lined</code> and <code>contrast</code> the cells touch the rails and each other, with a line between them and a mark at every corner, also where a cell spans (<code>@2xl/section:col-span-2</code>). The line is a 1px shadow into the gap and the marks are the cell's <code>::before</code> and <code>::after</code>, so a cell needs no wrapper; the cell's own classes win over the section's.
      </p>
      <DocsDemo name="landing-section/Grid" />
    </DocsSection>

    <DocsSection title="Backgrounds and bands">
      <p>
        <code>background</code> is a pattern in the lines' colour (<code>dots</code>, <code>grid</code>, <code>hatch</code>) or a <code>glow</code> of the tone, between the rails or across the window (<code>background-span</code>). The <code>background</code> slot fills the band with anything, such as a picture or a shader. <code>scheme</code> makes the band dark in a light page, or the other way round.
      </p>
      <DocsDemo name="landing-section/Backgrounds" />
    </DocsSection>

    <DocsSection title="Looks">
      <DocsDemo name="landing-section/Looks" />
    </DocsSection>

    <DocsApi component="MLandingSection" />
  </DocsPage>
</template>
