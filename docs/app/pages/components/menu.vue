<template>
  <DocsPage
    title="Menu"
    description="Actions and choices that open from a button or a right click."
    component="MMenu"
  >
    <DocsPlayground
      component="MMenu"
      :slots="{ trigger: '<MButton>Options</MButton>', default: '<MListItem title=&quot;Profile&quot; icon=&quot;person&quot; />\n<MListItem title=&quot;Settings&quot; icon=&quot;settings&quot; />\n<MListItem title=&quot;Sign out&quot; icon=&quot;logout&quot; />' }"
    />

    <p>
      The rows are the <NuxtLink to="/components/list">MListItem</NuxtLink> of a list, so everything a row can show works here too. For other content, use a <NuxtLink to="/components/popover">popover</NuxtLink>.
    </p>

    <DocsSection title="Basic">
      <p>
        The button goes in <code>#trigger</code>. <code>@click</code> on a row works for the mouse and the keys, and choosing closes the menu.
      </p>
      <DocsDemo name="menu/Basic" />

      <DocsSection title="Icons and shortcuts" :level="3">
        <p>
          <code>inset</code> lines a row without an icon up with the others. The <code>trailing</code> slot has room for a <NuxtLink to="/components/kbd">shortcut</NuxtLink>. It is only shown; listening for it is up to the app.
        </p>
        <DocsDemo name="menu/Icons" />
      </DocsSection>

      <DocsSection title="From data" :level="3">
        <DocsDemo name="menu/Data" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Submenus">
      <p>
        Items inside an item open beside it, to any depth.
      </p>
      <DocsDemo name="menu/Submenu" />
    </DocsSection>

    <DocsSection title="Selection">
      <p>
        With <code>v-model</code> the menu holds one value, and opens at the selected row.
      </p>
      <DocsDemo name="menu/Selected" />

      <DocsSection title="Checkboxes and groups" :level="3">
        <p>
          A group can have its own <code>v-model</code>, and so can a single row. Checkboxes leave the menu open.
        </p>
        <DocsDemo name="menu/Checkboxes" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Context menu">
      <p>
        <code>context</code> opens it at the pointer, on a right click or a long press.
      </p>
      <DocsDemo name="menu/Context" />
    </DocsSection>

    <DocsSection title="Account menu">
      <p>
        <code>#header</code> and <code>#footer</code> stay in place when the rows scroll.
      </p>
      <DocsDemo name="menu/Account" />
    </DocsSection>

    <DocsSection title="Position">
      <DocsDemo name="menu/Position" />

      <DocsSection title="Width" :level="3">
        <p>
          <code>match-width</code> makes it at least as wide as the trigger. For a fixed width, use <code>class</code>.
        </p>
        <DocsDemo name="menu/MatchWidth" />
      </DocsSection>

      <DocsSection title="Height" :level="3">
        <p>
          A menu is never taller than the room next to its trigger. <code>class</code> can make it shorter.
        </p>
        <DocsDemo name="menu/Scroll" />
      </DocsSection>

      <DocsSection title="Anchor" :level="3">
        <p>
          <code>anchor</code> places it at another element, or at anything with <code>getBoundingClientRect</code>.
        </p>
        <DocsDemo name="menu/Anchor" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Staying open">
      <p>
        <code>:close-on-select="false"</code> works on a row and on the menu. Every request to close fires <code>@close</code> with <code>event.detail.reason</code>: <code>select</code>, <code>escape</code>, <code>outside</code> or <code>trigger</code>. <code>event.preventDefault()</code> keeps it open.
      </p>
      <DocsDemo name="menu/PreventClose" />
    </DocsSection>

    <DocsSection title="In a dialog">
      <DocsDemo name="menu/Nested" />
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        Rows go from edge to edge in Material and are <code>inset</code> in Normal, unless you choose.
      </p>
      <DocsDemo name="menu/Variants" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="menu/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="menu/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <DocsDemo name="menu/Elevation" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="menu/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the panel (<code>root</code>, also of every submenu), <code>header</code>, <code>viewport</code> and <code>footer</code>, and the parts of every row and group in it under their names: <code>itemTitle</code>, <code>itemIcon</code>, <code>itemDescription</code>, <code>groupLabel</code>.
      </p>
      <DocsDemo name="menu/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <DocsDemo name="menu/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Arrow keys move between rows, Home and End go to the first and last, and typing finds a row by its text. Right opens a submenu and Left closes it. Escape closes everything and gives focus back to the trigger.
      </p>
      <p>
        The trigger names the menu. Without one, set <code>aria-label</code>. A menu is not part of the server-rendered page.
      </p>
    </DocsSection>

    <DocsApi component="MMenu" />
  </DocsPage>
</template>
