<script setup lang="ts">
const items = [
  { label: 'Germany', value: 1840 },
  { label: 'Türkiye', value: 1213 },
  { label: 'United States', value: 652 },
]
</script>

<template>
  <DocsPage
    title="Bar list"
    description="How many of each, with a bar for its share: the top statistics of a dashboard."
    component="MBarList"
  >
    <DocsPlayground
      component="MBarList"
      :initial="{ items, class: 'w-80' }"
      :hide="['items']"
    />

    <DocsDemo name="bar-list/Basic" />

    <p>
      Each row has a name, a bar and the number, written short as a metric is: <code>1.84K</code>, or with <code>format</code>. The rows are shown in the order they are given, so give the largest first. The bars are one column and begin and end in a line, also when a name is long. The list has no box: put it in an <code>MCard</code>, whose <code>info</code> says what is counted, and it takes the card's <code>size</code>.
    </p>

    <DocsSection title="Top statistics">
      <p>
        Without <code>total</code> the largest fills its bar. With it, each bar is a share of the whole, such as all requests, of which the list shows only the top ones. In an <code>MCardGroup</code> they are beside each other as there is room.
      </p>
      <DocsDemo name="bar-list/Statistics" />
    </DocsSection>

    <DocsSection title="Choosing a row">
      <p>
        With <code>@select</code> every row is a button, such as to filter the page by it. A row with <code>to</code> or <code>href</code> is a link. <code>color</code> is that of the bars, and a row can have its own.
      </p>
      <DocsDemo name="bar-list/Select" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without rows, skeletons stand in for them, as thick as the bars and on the line of the text. Rows that are there stay. Without rows, <code>emptyIcon</code> and <code>emptyText</code> stand in the middle. Both are <code>placeholderRows</code> high, so the card is as tall as those beside it; in a taller card the empty list fills it and stays in the middle.
      </p>
      <DocsDemo name="bar-list/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>item</code>, <code>row</code>, <code>icon</code>, <code>label</code>, <code>track</code>, <code>bar</code>, <code>value</code>, the empty state (<code>empty</code>, <code>ghost</code>, <code>ghostLabel</code>, <code>emptyLabel</code>, <code>emptyIcon</code>, <code>emptyText</code>), and while loading <code>skeleton</code> with the skeleton's own parts under it (<code>skeletonBar</code>).
      </p>
      <DocsDemo name="bar-list/Styling" />
    </DocsSection>

    <DocsApi component="MBarList" />
  </DocsPage>
</template>
