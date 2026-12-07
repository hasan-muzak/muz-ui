<template>
  <DocsPage
    title="Description list"
    description="Labels and their values, on the page of one thing."
    component="MDescriptionList"
  >
    <DocsPlayground
      component="MDescriptionList"
      :initial="{ items: [{ label: 'Plan', value: 'Business' }, { label: 'Owner', value: 'Grace Hopper' }, { label: 'Zone ID', value: '4c2d1f0e9b8a7c6d', mono: true, copy: true }, { label: 'Notes', value: null }] }"
      :hide="['items']"
    />

    <p>
      A <code>dl</code> of <code>items</code>. The label is beside its value, and goes above it when there is no room. <code>copy</code> puts a copy button after the value, <code>mono</code> writes it in the monospace font, and an empty value says <code>emptyText</code>. A slot such as <code>#value-status</code> takes markup.
    </p>
    <DocsDemo name="description-list/Basic" />

    <DocsSection title="Columns">
      <p>
        <code>columns</code> puts items side by side when the list has room: the list measures itself, not the screen, so it works in a narrow card too. <code>vertical</code> puts the label above its value; <code>span</code> lets an item take more columns.
      </p>
      <DocsDemo name="description-list/Grid" />
    </DocsSection>

    <DocsSection title="The page of one thing">
      <p>
        Below a page header, in a card. <code>loading</code> keeps the labels and shows skeletons for the values.
      </p>
      <DocsDemo name="description-list/Detail" />
    </DocsSection>

    <DocsSection title="Sizes and lines">
      <p>
        <code>sm</code> for a dense list, such as in a popover. <code>divided</code> draws a line between the items. <code>labelWidth</code> is the width of the labels.
      </p>
      <DocsDemo name="description-list/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>list</code>, <code>item</code>, <code>label</code>, <code>value</code>, and under their names those of the components inside: <code>copy</code> is the copy button of a value (<code>copyButton</code> the button in it) and <code>skeleton</code> the placeholder while it loads.
      </p>
      <DocsDemo name="description-list/Styling" />
    </DocsSection>

    <DocsApi component="MDescriptionList" />
  </DocsPage>
</template>
