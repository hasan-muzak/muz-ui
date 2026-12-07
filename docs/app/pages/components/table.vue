<script setup lang="ts">
import { members } from '../../demos/table/members'

const rows = members(12)
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'country', label: 'Country' },
  { key: 'requests', label: 'Requests' },
]
</script>

<template>
  <DocsPage
    title="Table"
    description="Rows of data to sort, page, select and expand, as cards on small screens."
    component="MTable"
  >
    <DocsPlayground
      component="MTable"
      :initial="{ rows, columns, sortable: true, pageSize: 5, label: 'Members', stack: 'md', class: 'w-full' }"
      :hide="['rows', 'columns', 'rowKey', 'rowSelectable', 'rowExpandable', 'sort', 'page', 'selected', 'expanded', 'order', 'widths']"
    />

    <DocsDemo name="table/Basic" />

    <p>
      <code>rows</code> are any objects and <code>columns</code> say what is shown of them: a <code>key</code>, a <code>label</code>, and a <code>field</code> when the value is elsewhere, also a path such as <code>owner.name</code> or a function. Numbers are written in the language of the app and stand at the end, a value that is not there is a <code>-</code>, and <code>format</code> writes it otherwise. Rows are told apart by their <code>id</code>, or what <code>rowKey</code> says.
    </p>
    <p>
      The table has no box of its own. In a <code>flush</code> card its text lines up with the title, and the card's footer is not needed: the pagination is the footer. It takes the width of what it is in and is never wider than that, so in a row of a flex layout give the card <code>flex-1</code>.
    </p>

    <DocsSection title="Cells">
      <p>
        <code>#cell-&lt;key&gt;</code> replaces the value of a column and receives the <code>row</code>, its <code>value</code> and its state, <code>#header-&lt;key&gt;</code> the label. <code>selectable</code> adds a checkbox to each row for <code>v-model:selected</code>, the keys of the rows. The one in the header takes all rows of the page. <code>'single'</code> takes one at a time, and <code>rowSelectable</code> says which can be taken. <code>#footer</code> is at the start of the footer.
      </p>
      <DocsDemo name="table/Cells" />
    </DocsSection>

    <DocsSection title="Pages">
      <p>
        <code>pageSize</code> splits the rows into pages, with an <code>MPagination</code> below. <code>pageSizes</code> lets someone choose. Sorting goes back to the first page, and a page that is gone after the rows changed becomes the last one.
      </p>
      <p>
        Clicking a header sorts up, down and back. <code>sortable</code> makes all columns sortable, and a column can say otherwise or give a function to compare rows. Text is compared as the language does, so <code>Item 2</code> is before <code>Item 10</code> and accents do not matter, and values that are not there are last in both directions. <code>multiSort</code> sorts by more columns with Shift, and <code>mustSort</code> leaves out the unsorted step.
      </p>
      <DocsDemo name="table/Pages" />
    </DocsSection>

    <DocsSection title="Toolbar and bulk actions">
      <p>
        The toolbar above the table holds the <code>#toolbar</code> slot, for <code>MFilters</code>, and <code>#toolbar-actions</code> at its end. <code>searchable</code> adds a search field that looks in the text of every column that is shown, as it is shown; a column with <code>searchable: false</code> is left out, and <code>v-model:search</code> holds the words. With <code>server</code> the table only gives the words, for the server to look for. <code>column-picker</code> adds a Columns menu, with <code>v-model:hidden-columns</code>; a column with <code>hideable: false</code> stays.
      </p>
      <p>
        Once rows are selected, the toolbar is the <code>#bulk-actions</code> slot, how many are selected and Clear selection, at the same height, so no row moves under the pointer. When the whole page is selected, Select all selects those of the other pages as well; with <code>server</code> it sets <code>v-model:all-selected</code>, since the table has no keys of rows it never loaded, and the slot's <code>all</code> says the action is for every row that matches.
      </p>
      <DocsDemo name="table/Toolbar" />
    </DocsSection>

    <DocsSection title="From a server">
      <p>
        With <code>server</code> the rows are the page that is shown, sorted by the server. The table only changes <code>v-model:sort</code>, <code>v-model:page</code> and <code>v-model:page-size</code>, and <code>total</code> says how many there are. Watch them and load, or give them to <code>useFetch</code> as its query, which loads again by itself. <code>loading</code> keeps the rows and shows a bar; without rows, the cells are skeletons. While it loads, sorting and other pages wait, so clicks do not send one request after another; <code>:lock-while-loading="false"</code> lets them through.
      </p>
      <DocsDemo name="table/Server" />
    </DocsSection>

    <DocsSection title="Expanding rows">
      <p>
        <code>#expanded</code> is below a row that is open, and a button for it is in every row, or in those <code>rowExpandable</code> says. <code>v-model:expanded</code> has their keys. The arrows open and close the row that has focus.
      </p>
      <DocsDemo name="table/Expand" />
    </DocsSection>

    <DocsSection title="Clicking rows">
      <p>
        <code>@row-click</code> receives the row and the event, such as to open its page, and Enter does the same. Clicks on buttons, links and fields in a row are theirs. Without it, a click selects the row in a <code>selectable</code> table, or opens it. Rows that can be used this way are one stop of Tab; the arrows, Page Up, Page Down, Home and End go to the others.
      </p>
      <DocsDemo name="table/Clicks" />
    </DocsSection>

    <DocsSection title="Fixed columns">
      <p>
        <code>fixed: 'start'</code> or <code>'end'</code> keeps a column at that side while the others scroll, and moves it there. A shadow shows when there is more below it. The checkbox and the expand button stay with the columns at the start. Give such a column a <code>width</code>, so it is in its place before the page is measured. <code>maxHeight</code> scrolls up and down with the header staying at the top.
      </p>
      <DocsDemo name="table/Fixed" />
    </DocsSection>

    <DocsSection title="Moving and resizing columns">
      <p>
        With <code>reorderable</code> a header can be dragged to another place among those on its side, or moved with the arrows on the handle at its start, which shows on hover. <code>v-model:order</code> has the keys, to keep. With <code>resizable</code> its edge can be dragged or moved with the arrows, and a double click gives it back the width of its content. <code>v-model:widths</code> has the widths in pixels. A column can opt out of either.
      </p>
      <DocsDemo name="table/Reorder" />
    </DocsSection>

    <DocsSection title="Many rows">
      <p>
        <code>virtual</code> puts only the rows in view into the page, for thousands of them, and needs <code>maxHeight</code>. The columns then keep the width they had on the first rows, as those that come later would change it.
      </p>
      <DocsDemo name="table/Virtual" />
    </DocsSection>

    <DocsSection title="Cards">
      <p>
        Narrower than <code>stack</code>, every row is a card with its values below each other, and the headers are buttons to sort. It is the width of the table and not of the screen that counts, so a table in a narrow card is a list of cards on a wide screen too, and the server already sends it so. <code>hideInCard</code> leaves a column out there, and <code>:stack="false"</code> keeps the table.
      </p>
      <DocsDemo name="table/Cards" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        Without rows yet, <code>loading</code> fills the table with skeletons, each where its column's text would be. Without rows at all, it shows a small <code>MEmptyState</code> under the header: <code>emptyText</code> is its title, <code>emptyDescription</code> the smaller line below, and the <code>empty-actions</code> slot its buttons. The <code>empty</code> slot replaces it all. A table narrower than its <code>stack</code> shows cards, and an empty one only the empty state.
      </p>
      <DocsDemo name="table/States" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        In a card it takes the card's <code>size</code>. <code>striped</code> tints every other row.
      </p>
      <DocsDemo name="table/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, and those of the components inside under their names: <code>search</code> is the search field (<code>searchContainer</code>, <code>searchInput</code>), <code>columnsMenu</code> and <code>columnsButton</code> the menu of columns, <code>headerCheckbox</code> the checkbox that selects every row and <code>rowCheckbox</code> those of the rows, <code>selectEvery</code> and <code>bulkClear</code> the buttons of the selection, <code>tooltip</code> the description of a column, <code>skeleton</code>, <code>emptyState</code>, <code>progress</code> and <code>pagination</code> the rest.
      </p>
      <DocsDemo name="table/Styling" />
    </DocsSection>

    <DocsApi component="MTable" />
  </DocsPage>
</template>
