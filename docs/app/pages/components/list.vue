<template>
  <DocsPage
    title="List"
    description="Rows of text, links and actions: from a settings page to a sidebar."
    component="MListItem"
  >
    <DocsPlayground
      component="MListItem"
      :initial="{ title: 'Inbox', description: 'Everything new', icon: 'inbox', trailing: '12' }"
      wrap="MList"
      :hide="['modelValue', 'value', 'closeOnSelect']"
    />

    <p>
      <code>MListItem</code> is one row, and what is around it decides what it does. In an <code>MList</code> it is a button or a link, in a <code>rail</code> an icon, and in an <NuxtLink to="/components/menu">MMenu</NuxtLink> a menu item. Items inside an item fold out, or become a submenu.
    </p>

    <DocsSection title="Basic">
      <p>
        Give a row an <code>icon</code> or <code>avatar</code>, a <code>description</code>, and text at the end with <code>trailing</code>.
      </p>
      <DocsDemo name="list/Basic" />

      <DocsSection title="From data" :level="3">
        <p>
          <code>items</code> takes the props of each row. <code>type</code> makes an entry a group or a divider, and <code>@select</code> says which row was pressed.
        </p>
        <DocsDemo name="list/Data" />
      </DocsSection>

      <DocsSection title="Two lines" :level="3">
        <p>
          <code>divided</code> draws lines between the rows.
        </p>
        <DocsDemo name="list/People" />
      </DocsSection>

      <DocsSection title="Groups" :level="3">
        <DocsDemo name="list/Groups" />
      </DocsSection>

      <DocsSection title="Folding groups" :level="3">
        <p>
          <code>collapsible</code> makes the heading a button that folds the rows of the group, with <code>v-model:open</code>. As data: <code>{ type: 'group', collapsible: true, open: false }</code>. A group with the current page starts open. In a rail the heading stays a line.
        </p>
        <DocsDemo name="list/FoldingGroups" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Links">
      <p>
        <code>to</code> goes through the app's router, and the row is marked on its own page. <code>href</code> makes a plain link. For <code>NuxtLink</code> and its prefetching, set <code>:as</code>. Wrap a sidebar in <code>&lt;nav aria-label="Main"&gt;</code>.
      </p>
      <DocsDemo name="list/Links" />
    </DocsSection>

    <DocsSection title="Nested">
      <p>
        Put items in the <code>items</code> slot, to any depth. The item with the current page inside opens by itself.
      </p>
      <DocsDemo name="list/Nested" />

      <DocsSection title="Links with items" :level="3">
        <p>
          A link keeps its own press, so its arrow becomes a button.
        </p>
        <DocsDemo name="list/SplitLink" />
      </DocsSection>

      <DocsSection title="Controlled" :level="3">
        <p>
          <code>v-model:opened</code> holds the <code>value</code> of every open item, for example to remember them. <code>guides</code> draws a line beside the inner items.
        </p>
        <DocsDemo name="list/Opened" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Rail">
      <p>
        <code>rail</code> leaves only the icons. The text becomes a tooltip, and items inside an item a menu.
      </p>
      <DocsDemo name="list/Rail" />
    </DocsSection>

    <DocsSection title="Selection">
      <p>
        With <code>v-model</code>, pressing a row selects its <code>value</code>.
      </p>
      <DocsDemo name="list/Selection" />

      <DocsSection title="Multiple" :level="3">
        <DocsDemo name="list/Multiple" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Controls in a row">
      <p>
        <code>as="label"</code> makes the whole row press the switch in it.
      </p>
      <DocsDemo name="list/Switches" />

      <DocsSection title="Actions" :level="3">
        <p>
          Buttons go in the <code>actions</code> slot, next to the row's own button.
        </p>
        <DocsDemo name="list/Actions" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="list/Variants" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        The list's <code>color</code> is for what is selected, a row's own for the whole row.
      </p>
      <DocsDemo name="list/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="list/Sizes" />
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="list/States" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        <code>item-radius</code> is for the rows, <code>radius</code> for the list around them.
      </p>
      <DocsDemo name="list/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        A list has no background until it has one of these.
      </p>
      <DocsDemo name="list/Elevation" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="list/Animation" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> goes to the row, <code>ui</code> to its parts. A selected row has <code>data-active</code>.
      </p>
      <DocsDemo name="list/Customization" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        A list's <code>ui</code> reaches every row and group in it: <code>itemTitle</code>, <code>itemIcon</code>, <code>itemAvatarBox</code>, <code>groupLabel</code>. A row's own <code>ui</code> comes after, so it wins.
      </p>
      <DocsDemo name="list/Styling" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        A list is a list for screen readers, and every row a button or link that Tab reaches. A selected row has <code>aria-current</code>; with <code>multiple</code> the rows are checkboxes.
      </p>
      <p>
        Nested items are in the server-rendered page while they are folded, and the browser's search finds and opens them.
      </p>
    </DocsSection>

    <DocsApi component="MList" />
    <DocsApi component="MListItem" />
    <DocsApi component="MListGroup" />
  </DocsPage>
</template>
