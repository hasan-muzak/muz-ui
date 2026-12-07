<template>
  <DocsPage
    title="Styling"
    description="Change any element of any component: class for its root, ui for every part inside, including the components it is made of."
  >
    <DocsSection title="class and ui">
      <p>
        <code>class</code> goes on the root. <code>ui</code> takes classes per part. Your classes are merged over the theme's with tailwind-merge, so a conflicting class wins: <code>text-lg</code> replaces the theme's text size instead of fighting it.
      </p>
      <DocsCode file="styling/card.vue" />
    </DocsSection>

    <DocsSection title="Parts of the components inside">
      <p>
        A component made of others passes their parts on under a prefix. The sidebar draws a rail; the rail draws items; an item has a label. So <code>railLabel</code> reaches the label of every rail item, and <code>listItemTitle</code> the title of every row in the sidebar's list. The prefixes go as deep as the components do.
      </p>
      <DocsCode file="styling/sidebar.vue" />
      <p>
        Your editor completes the keys. Each component page lists its parts in the API table, and its Styling example uses a few.
      </p>
    </DocsSection>

    <DocsSection title="Collections">
      <p>
        A list, tabs, a timeline or a table give their parts to every item. An item's own <code>ui</code> comes after, so it wins.
      </p>
      <DocsCode file="styling/list.vue" />
    </DocsSection>

    <DocsSection title="Use the theme's values">
      <ul>
        <li>Colours: the roles, such as <code>bg-surface-container</code> or <code>text-on-surface-variant</code>. See <NuxtLink to="/guides/colours">Colours and themes</NuxtLink>.</li>
        <li>Corners: most components take <code>radius</code>, from <code>none</code> to <code>full</code>, and follow <code>shape: 'sharp'</code>.</li>
        <li>Sizes: <code>size</code> from <code>xs</code> to <code>xl</code> where a component has it.</li>
        <li>Lengths are in <code>rem</code>, so the whole interface grows with the root font size.</li>
      </ul>
    </DocsSection>
  </DocsPage>
</template>
