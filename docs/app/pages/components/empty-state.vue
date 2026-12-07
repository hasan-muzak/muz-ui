<template>
  <DocsPage
    title="Empty state"
    description="What a place shows while there is nothing in it: why, and what to do about it."
    component="MEmptyState"
  >
    <DocsPlayground
      component="MEmptyState"
      :initial="{ title: 'No files found', description: 'Your search did not match any files. Try other words.', icon: 'description', orbit: ['folder', 'grid_on', 'article', 'image', 'table_chart', 'play_circle'] }"
      :slots="{ actions: '<MButton variant=&quot;outlined&quot;>Clear search</MButton><MButton icon=&quot;add&quot;>New document</MButton>' }"
    />

    <p>
      The picture is drawn from the theme's own parts: rings that fade out, small boxes around them in <code>orbit</code>, and a scene in the middle. It takes the theme's colours and corners, and the dark scheme, without an image to load. Say what is missing in the title, and why or what to do in the description; the actions do it.
    </p>
    <DocsDemo name="empty-state/Basic" />

    <DocsSection title="Scenes">
      <p>
        <code>scene</code> is the middle: <code>icon</code> a box with <code>icon</code>, <code>list</code> rows of which one stands out, <code>chart</code> the bars of a chart. <code>none</code> leaves the picture out.
      </p>
      <DocsDemo name="empty-state/Scenes" />
    </DocsSection>

    <DocsSection title="People, and still working">
      <p>
        <code>orbit</code> takes people as <code>{ name, src }</code> too. <code>loading</code> sends waves out from the middle while something is on its way, such as a sync. <code>color</code> is the accent of what stands out.
      </p>
      <DocsDemo name="empty-state/Syncing" />
    </DocsSection>

    <DocsSection title="A first step">
      <p>
        <code>dashed</code> says something can be put here. <code>lg</code> is for a whole page, and <code>level</code> makes the title a heading. The default slot is below the actions.
      </p>
      <DocsDemo name="empty-state/Start" />
    </DocsSection>

    <DocsSection title="In a table">
      <p>
        A table without rows shows a small one with <code>emptyText</code> as its title. Its <code>empty</code> slot takes one of your own.
      </p>
      <DocsDemo name="empty-state/InTable" />
    </DocsSection>

    <DocsSection title="Your own illustration">
      <p>
        The <code>scene</code> slot replaces the middle and keeps the rings and <code>orbit</code> around it. The <code>illustration</code> slot replaces the whole picture, such as with an SVG of your own. Draw it in <code>currentColor</code> and the theme's colours, so it follows the dark scheme.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: the <code>rings</code>, the marks of <code>orbit</code>, each scene (<code>tile</code>, <code>rows</code> and <code>rowDot</code>, <code>chart</code> and <code>chartBars</code>), <code>title</code>, <code>description</code>, <code>actions</code>. The avatars of <code>orbit</code> come under <code>person</code>: <code>personInitials</code>, <code>personImage</code>.
      </p>
      <DocsDemo name="empty-state/Styling" />
    </DocsSection>

    <DocsApi component="MEmptyState" />
  </DocsPage>
</template>
