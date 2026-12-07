<template>
  <DocsPage
    title="Pagination"
    description="Pages of a long list, with their size."
    component="MPagination"
  >
    <DocsPlayground
      component="MPagination"
      :initial="{ total: 248, pageSizes: [10, 25, 50] }"
      :hide="['infoText']"
    />

    <DocsDemo name="pagination/Basic" />

    <p>
      Give it <code>total</code>, the number of things on all pages together, and bind <code>v-model:page</code>, which counts from 1. The first and the last page always have a button. Once there are enough pages there are always as many buttons, so they do not move away from the pointer while someone clicks through them.
    </p>

    <DocsSection title="Page size">
      <p>
        <code>pageSizes</code> adds a select for <code>v-model:page-size</code>. When it changes, the page is the one with the first thing that was shown before.
      </p>
      <DocsDemo name="pagination/Sizes" />
    </DocsSection>

    <DocsSection title="Smaller">
      <p>
        Without <code>numbers</code> it is the arrows alone, and <code>edges</code> adds the first and the last page. <code>siblings</code> says how many pages are on each side of the current one, and <code>info</code> can be left out. The default slot is at the start, such as for what was selected.
      </p>
      <DocsDemo name="pagination/Compact" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part and those of the components inside: <code>page</code> are the buttons with numbers and <code>pageLabel</code> their numbers, <code>arrow</code> the buttons with arrows and <code>arrowIcon</code> the arrows, <code>select</code> the select of the page size, with <code>selectLabel</code> and its other parts. <code>end</code> holds the information and the buttons together.
      </p>
      <DocsDemo name="pagination/Styling" />
    </DocsSection>

    <DocsApi component="MPagination" />
  </DocsPage>
</template>
