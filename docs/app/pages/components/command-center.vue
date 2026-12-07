<script setup lang="ts">
const groups = [
  {
    label: 'Pages',
    items: [
      { label: 'Dashboard', icon: 'dashboard' },
      { label: 'Invoices', icon: 'receipt_long', shortcut: 'g i' },
      { label: 'Customers', icon: 'group', badge: 12 },
    ],
  },
  {
    label: 'Actions',
    items: [
      { label: 'Create invoice', icon: 'add', shortcut: 'mod+i' },
      { label: 'Sign out', icon: 'logout' },
    ],
  },
]
</script>

<template>
  <DocsPage
    title="Command center"
    description="Search and jump anywhere from one box: groups, filters, pages of their own, and a shortcut to open it."
    component="MCommandCenter"
  >
    <DocsPlayground
      component="MCommandCenter"
      :initial="{ groups, inline: true }"
      :hide="['groups', 'items', 'open', 'search', 'scope']"
    />

    <p>
      Material has no command palette, so this is its search view: a search line over a divider and the results below, in a dialog near the top of the screen and full screen on a phone. The rows are those of our menus. Focus stays in the search; the arrows move the highlight, Enter chooses, Escape closes. <kbd>⌘K</kbd> or <kbd>Ctrl+K</kbd> opens it from anywhere; <code>shortcut</code> changes the keys, <code>false</code> leaves them out.
    </p>
    <DocsDemo name="command-center/Basic" />

    <DocsSection title="On the page">
      <p>
        <code>inline</code> is the box alone, without the dialog and the shortcut, for a page of its own or a panel. The demos below use it so you can try them in place.
      </p>
      <DocsDemo name="command-center/Inline" />
    </DocsSection>

    <DocsSection title="Rows">
      <p>
        A row has a <code>label</code> and a <code>description</code>, both searched, with <code>keywords</code> that find it too. <code>icon</code> stands before it, in a circle with <code>color</code>, or an <code>avatar</code>. <code>badge</code> and <code>shortcut</code> come after it. <code>to</code> and <code>href</code> make it a link, and <code>onSelect</code> or <code>@select</code> do the rest. It closes after a choice, unless the row has <code>keepOpen</code>.
      </p>
    </DocsSection>

    <DocsSection title="Pages">
      <p>
        A row with <code>items</code> or <code>groups</code> opens a page of its own, with a button back; Backspace in an empty search and Escape go back too. What is inside a page is found from the start, after the names of the pages on the way: type <em>tax</em> in the demos above. A group with <code>max</code> shows that many and ends with a row that opens all of them.
      </p>
    </DocsSection>

    <DocsSection title="Filters">
      <p>
        <code>filters="chips"</code> puts the groups above the results as filter chips, each with how many fit what was typed. <code>v-model:scope</code> is the one chosen.
      </p>
      <DocsDemo name="command-center/Filters" />
      <p>
        <code>filters="side"</code> lists them beside the results, as the pills of a navigation drawer, where there is room; on a phone they are chips.
      </p>
      <DocsDemo name="command-center/Side" />
    </DocsSection>

    <DocsSection title="Before anything is typed">
      <p>
        A group with <code>idle</code> is only there before anything is typed, such as recent ones or quick actions. <code>layout: 'tiles'</code> lays a group side by side. <code>columns</code> puts the groups two by two where there is room.
      </p>
      <DocsDemo name="command-center/Quick" />
    </DocsSection>

    <DocsSection title="Searching on a server">
      <p>
        With <code>ignore-filter</code> what is typed hides nothing: the app finds the rows, from <code>v-model:search</code>, and sets <code>loading</code> while it does.
      </p>
      <DocsDemo name="command-center/Server" />
    </DocsSection>

    <DocsSection title="Your own parts">
      <p>
        <code>before</code> is above the results, such as cards of today's meetings; <code>footer</code> at the end of the keys, such as a link to help. <code>item</code> replaces what is in a row and <code>empty</code> the text without results.
      </p>
      <DocsDemo name="command-center/Slots" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, also those of what is inside it under their names: <code>itemTitle</code> and <code>itemIcon</code> of the rows, <code>hintKbd</code> the keys at the bottom, <code>clearIcon</code> the button that clears the search, <code>dialogOverlay</code> the dialog it opens in. How tall the results are is <code>results: 'max-h-80'</code>.
      </p>
      <DocsDemo name="command-center/Styling" />
    </DocsSection>

    <DocsApi component="MCommandCenter" />
  </DocsPage>
</template>
