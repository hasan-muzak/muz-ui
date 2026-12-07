<template>
  <DocsPage
    title="App layout"
    description="The frame of an app: navigation, a header, the content and a footer, with a drawer on a narrow screen."
    component="MAppLayout"
  >
    <p>
      Each app has a layout of its own, so this is the frame they share, and the variants are how its parts are told apart. The navigation is an <code>MSidebar</code> or an <code>MNavigationRail</code> in the <code>navigation</code> slot, the header an <code>MAppBar</code>; the content scrolls and the rest stays. It fills the screen; in these demos it fills a box, with <code>class="h-full"</code>, and folds into a drawer under 768px (<code>breakpoint="md"</code>), as the box is narrower than a screen.
    </p>

    <DocsSection title="Bordered">
      <p>
        The default: one surface, with lines between the navigation, the header and the content. The sidebar folds with its button, and the layout keeps it for the next visit with <code>persist</code>.
      </p>
      <DocsDemo name="app-layout/Bordered" />
    </DocsSection>

    <DocsSection title="Inset">
      <p>
        Material's panes: the navigation on the window, the header and the content on a pane raised from it. <code>bg-app</code> and <code>bg-pane</code> are the two colours, and keep the pane raised in light and dark. The <code>footer</code> is below the pane, such as a status bar.
      </p>
      <DocsDemo name="app-layout/Inset" />
    </DocsSection>

    <DocsSection title="Header across">
      <p>
        <code>header-width="full"</code> puts the header above the navigation too, as in a mail app. <code>plain</code> has no lines.
      </p>
      <DocsDemo name="app-layout/Full" />
    </DocsSection>

    <DocsSection title="On a phone">
      <p>
        Under <code>breakpoint</code> (1024px by default) the navigation is Material's modal navigation drawer, opened from the button the app bar has then. In the drawer the sidebar does not fold, and a row closes it. Without a <code>header</code> the layout has a bar with <code>title</code> there. Widths are the layout's own, so in a box it behaves as on a screen that wide.
      </p>
      <DocsDemo name="app-layout/Narrow" />
    </DocsSection>

    <DocsSection title="Kept for the next visit">
      <p>
        With <code>persist</code> the folded navigation is there again on the next visit. In Nuxt it is a cookie, so the server renders it folded and nothing jumps; in a single-page app it is <code>localStorage</code>. A text names it, for apps with more than one layout. <code>createMuz({ storage })</code> takes other storage.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part of the layout, such as <code>navigation</code>, <code>header</code>, <code>main</code> and <code>footer</code>, and those of the components inside under their names: the bar it puts at the top is <code>appBar</code>, with <code>appBarTitle</code> and <code>appBarMenuIcon</code>; the drawer of the navigation on small screens is <code>drawer</code>, with <code>drawerContent</code> and the rest of its parts.
      </p>
      <DocsDemo name="app-layout/Styling" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        The first thing a keyboard reaches is a link to the content, shown when it has focus. The content is the page's <code>main</code>, the header its <code>header</code>. The drawer takes focus while open and gives it back to the menu button.
      </p>
    </DocsSection>

    <DocsApi component="MAppLayout" />
  </DocsPage>
</template>
