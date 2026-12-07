<script setup lang="ts">
import { files } from '../../demos/tree/files'
</script>

<template>
  <DocsPage
    title="Tree"
    description="A hierarchy to open, select and check, loaded as it opens."
    component="MTree"
  >
    <DocsPlayground
      component="MTree"
      :initial="{ 'items': files, 'expanded': ['app', 'components'], 'aria-label': 'Files', 'class': 'w-full max-w-sm' }"
      :hide="['items', 'load', 'expanded', 'checked']"
    />

    <DocsDemo name="tree/Basic" />

    <p>
      Each item has a <code>value</code>, which tells it apart from all others, and a <code>label</code>; <code>children</code> are the items inside it. A row opens and closes with a click on it or its arrow, and with the keyboard: the tree is one stop for <kbd>Tab</kbd>, <kbd>↑</kbd> and <kbd>↓</kbd> go from row to row, <kbd>→</kbd> opens an item and then goes into it, <kbd>←</kbd> goes out and then closes it, <kbd>Home</kbd> and <kbd>End</kbd> go to the ends, and typing goes to the row that starts with it. <code>v-model:expanded</code> holds the values of the open items. Name the tree with <code>aria-label</code>.
    </p>

    <DocsSection title="Selection">
      <p>
        With <code>selection="single"</code> a click, <kbd>Enter</kbd> or <kbd>Space</kbd> selects a row, and <code>v-model</code> is its value. With <code>multiple</code> each row turns on and off by itself, <kbd>Shift</kbd> with the arrows selects as it goes, and <code>v-model</code> is a list.
      </p>
      <DocsDemo name="tree/Selection" />
    </DocsSection>

    <DocsSection title="Checkboxes">
      <p>
        <code>checkable</code> puts a checkbox on every row, and <code>v-model:checked</code> holds the values of the checked ones. A click or <kbd>Space</kbd> checks a row; its arrow still opens it. Checking an item checks what is in it, an item is checked once all of its own are, and partly checked while some are. <code>:propagate="false"</code> checks each item by itself.
      </p>
      <DocsDemo name="tree/Checkboxes" />
    </DocsSection>

    <DocsSection title="Loading children">
      <p>
        An item with <code>hasChildren</code> and no <code>children</code> gets them from <code>load</code> the first time it opens, with a spinner in place of its arrow meanwhile. When the promise is rejected, the item closes again and says <code>errorText</code>, with a button to try again; opening it again tries again too. A checked item checks what it turns out to have.
      </p>
      <DocsDemo name="tree/Lazy" />
    </DocsSection>

    <DocsSection title="Guides">
      <p>
        <code>guides</code> draws a line down the rows under every open item, from the middle of its arrow.
      </p>
      <DocsDemo name="tree/Guides" />
    </DocsSection>

    <DocsSection title="Filter">
      <p>
        <code>filter</code> shows the items whose label has its words, in any order, with all that is in them, and the items around them, which it opens. What was found is marked, as in <NuxtLink to="/components/highlight">highlight</NuxtLink>. Only items that are loaded are looked through.
      </p>
      <DocsDemo name="tree/Filter" />
    </DocsSection>

    <DocsSection title="Links">
      <p>
        An item with <code>to</code> or <code>href</code> is a link, for the pages of a site. <code>active</code> marks the current page, and the items around it are open from the first render, also on the server.
      </p>
      <DocsDemo name="tree/Links" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> sets the height of the rows, their text and icons: those of a <NuxtLink to="/components/list">list</NuxtLink>, from 24px to 56px.
      </p>
      <DocsDemo name="tree/Sizes" />
    </DocsSection>

    <DocsSection title="Large trees">
      <p>
        With <code>virtual</code>, only the rows in view are in the page, so ten thousand rows scroll as easily as ten. The tree then needs a height, through <code>class</code>, and every row is as tall as its <code>size</code> says.
      </p>
      <DocsDemo name="tree/Large" />
    </DocsSection>

    <DocsSection title="Slots">
      <p>
        <code>label</code> replaces the label, <code>trailing</code> adds text at the end, and <code>item</code> replaces all that follows the arrow and the checkbox. <code>actions</code> puts buttons at the end of a row, shown while it is pointed at or has focus; their clicks and keys stay theirs. Each gets the <code>item</code> and its <code>level</code>.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>tree</code>, <code>row</code>, <code>guide</code>, <code>toggle</code> and its <code>toggleIcon</code>, <code>checkbox</code> with the checkbox's parts under it (<code>checkboxControl</code>, <code>checkboxMark</code>…), <code>icon</code>, <code>label</code> with the mark of a match under <code>highlight</code> (<code>highlightMark</code>), <code>badge</code>, <code>trailing</code>, <code>actions</code>, the error of a load (<code>error</code>, <code>errorIcon</code>, <code>errorText</code>, and <code>retry</code> with the button's parts), <code>empty</code>, and the row's <code>ripple</code> and <code>spinner</code> with theirs. An item's own <code>ui</code> is added to that of its row.
      </p>
      <DocsDemo name="tree/Styling" />
    </DocsSection>

    <DocsApi component="MTree" />
  </DocsPage>
</template>
