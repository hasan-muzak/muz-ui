<template>
  <DocsPage
    title="Kanban"
    description="Columns of cards that move between them as their state changes."
    component="MKanban"
  >
    <DocsPlayground
      component="MKanban"
      :initial="{
        label: 'Sprint',
        modelValue: [
          { key: 'todo', title: 'To do', color: 'neutral', items: [{ id: 1, title: 'Billing page', tags: ['Web'], avatar: 'Ada Lovelace' }, { id: 2, title: 'Rate limit the API' }] },
          { key: 'doing', title: 'In progress', color: 'info', limit: 2, items: [{ id: 3, title: 'Search', description: 'Find anything from anywhere.' }] },
          { key: 'done', title: 'Done', color: 'success', items: [] },
        ],
      }"
      :hide="['modelValue', 'messages']"
    />

    <p>
      Use it for work that goes through stages: tasks, deals, tickets, hiring. To put one list in order, use a <NuxtLink to="/components/sortable-list">sortable list</NuxtLink>; to compare many things by their fields, a <NuxtLink to="/components/table">table</NuxtLink>.
    </p>

    <DocsSection title="Basic">
      <p>
        <code>v-model</code> is the list of columns, each with a <code>key</code>, a <code>title</code> and its cards in <code>items</code>. The default card shows a <code>title</code>, a <code>description</code>, <code>tags</code> and an <code>avatar</code>. A card moves within its column and to the others; <code>move</code> says from which column and place to which.
      </p>
      <DocsDemo name="kanban/Basic" />
    </DocsSection>

    <DocsSection title="Limits">
      <p>
        A column's <code>limit</code> shows next to its count. Past it the count, and the column's <code>data-over</code>, turn to a warning. Nothing stops the drop: a limit is a signal for the team, not a rule.
      </p>
      <DocsDemo name="kanban/Limits" />
    </DocsSection>

    <DocsSection title="Your own card">
      <p>
        <code>#card</code> is the content of each card and <code>#column-header</code> the top of each column. With <code>card-clickable</code> a click or Enter sends <code>card-click</code>, to open the card; Space still picks it up, and the click after a drag does not count.
      </p>
      <DocsDemo name="kanban/CustomCard" />
    </DocsSection>

    <DocsSection title="Column footer">
      <p>
        <code>#column-footer</code> sits under the cards, such as a button that adds one. <code>empty-text</code> or <code>#empty</code> fills a column without cards.
      </p>
      <DocsDemo name="kanban/ColumnFooter" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Every card is a tab stop that says how to move it. Space picks it up, Up and Down move it in its column, Left and Right to the column before or after, at the same height where it can, Space drops it and Escape takes it back. Each step is read out with the column's title. <code>messages</code> and <code>instructions</code> change the words.
      </p>
      <p>
        Each column is named by its title, and the board by <code>label</code>. Columns that do not fit scroll sideways, and the board scrolls by itself while a card is dragged near its edge.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>column</code>, <code>header</code>, <code>swatch</code>, <code>title</code>, <code>count</code>, <code>cards</code>, <code>card</code>, <code>cardTitle</code>, <code>cardDescription</code>, <code>cardFooter</code>, <code>cardTags</code>, <code>indicator</code>, <code>empty</code>, <code>footer</code>, <code>moving</code> and <code>overlay</code>, and the parts of the tags and avatars under <code>tag</code> and <code>avatar</code>. A column's own <code>ui</code> comes after the board's, a card's after its column's.
      </p>
      <DocsDemo name="kanban/Styling" />
    </DocsSection>

    <DocsApi component="MKanban" />
  </DocsPage>
</template>
