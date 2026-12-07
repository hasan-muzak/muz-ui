<template>
  <DocsPage
    title="Sortable list"
    description="A list to put in order, by dragging its rows or with the keyboard."
    component="MSortableList"
  >
    <DocsPlayground
      component="MSortableList"
      :initial="{ modelValue: [{ id: 1, title: 'Write the brief' }, { id: 2, title: 'Sketch the screens' }, { id: 3, title: 'Build the prototype' }, { id: 4, title: 'Ship it' }], label: 'Steps' }"
      :hide="['modelValue', 'messages']"
    />

    <p>
      Use it where the order is the point: steps, priorities, the columns of a table, the widgets of a dashboard. To move cards between states, use a <NuxtLink to="/components/kanban">kanban</NuxtLink>; to show a ranking that people do not change, a <NuxtLink to="/components/list">list</NuxtLink>.
    </p>

    <DocsSection title="Basic">
      <p>
        <code>v-model</code> is the list. Rows are told apart by <code>id</code>, then <code>key</code>, or by the field <code>item-key</code> names; their text is <code>label</code>, <code>title</code> or <code>name</code>, or the field <code>item-label</code> names. While a row is dragged, a copy follows the pointer and an outline shows where it will land; the others make room.
      </p>
      <DocsDemo name="sortable-list/Basic" />
    </DocsSection>

    <DocsSection title="Handle">
      <p>
        Without <code>handle</code> the whole row drags, and on touch it lifts after a short hold, so a swipe still scrolls the page. With it only the handle drags: the row can hold switches, buttons and links, and touch drags at once. <code>#item</code> is the content of each row.
      </p>
      <DocsDemo name="sortable-list/Handle" />
    </DocsSection>

    <DocsSection title="Between lists">
      <p>
        Lists with the same <code>group</code> trade rows. <code>move</code> says what moved, from which list to which, by their <code>name</code>; both lists send it. An empty list keeps room to drop into.
      </p>
      <DocsDemo name="sortable-list/Between" />
    </DocsSection>

    <DocsSection title="Rows that stay">
      <p>
        A row with <code>disabled: true</code> can not be picked up; the others still move around it. <code>disabled</code> on the list stops every row.
      </p>
      <DocsDemo name="sortable-list/Disabled" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        The heights and text are those of list rows.
      </p>
      <DocsDemo name="sortable-list/Sizes" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Every row, or its handle, is a tab stop that says how to move it. Space or Enter picks the row up, the arrow keys move it, Space or Enter drops it and Escape takes it back; in a group, Left and Right move it to the list before or after. Each step is read out, with the list's <code>label</code> when the row changes lists. <code>messages</code> and <code>instructions</code> change the words.
      </p>
      <p>
        The copy under the pointer is hidden from screen readers, and the rows make room without motion when animations are off or reduced.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>items</code>, <code>item</code>, <code>handle</code>, <code>handleIcon</code>, <code>content</code>, <code>indicator</code> where a row will land, <code>moving</code> for the rows that make room, and <code>overlay</code> for the copy under the pointer. A row's own <code>ui</code> comes after them. A row has <code>data-placeholder</code> where a dragged row will land, <code>data-lifted</code> while it moves with the keyboard and <code>data-locked</code> when it can not move.
      </p>
      <DocsDemo name="sortable-list/Styling" />
    </DocsSection>

    <DocsApi component="MSortableList" />
  </DocsPage>
</template>
