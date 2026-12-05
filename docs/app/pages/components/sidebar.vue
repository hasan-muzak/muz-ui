<script setup lang="ts">
const sections = [
  {
    label: 'Analyze',
    icon: 'monitoring',
    items: [
      { title: 'Overview', icon: 'home', value: 'overview' },
      { title: 'Reports', icon: 'bar_chart', value: 'reports' },
    ],
  },
  {
    label: 'Protect',
    icon: 'verified_user',
    items: [
      { title: 'Threats', icon: 'gpp_maybe', value: 'threats' },
      { title: 'Rules', icon: 'rule', value: 'rules' },
    ],
  },
  {
    label: 'Admin',
    icon: 'admin_panel_settings',
    items: [
      { title: 'Members', icon: 'group', value: 'members' },
    ],
  },
]
</script>

<template>
  <DocsPage
    title="Sidebar"
    description="The navigation of an app, ready to use: sections in a rail, rows beside it, folds to its icons."
    component="MSidebar"
  >
    <DocsPlayground
      component="MSidebar"
      :initial="{ sections, modelValue: 'overview', class: 'h-96' }"
      :hide="['items', 'sections', 'modelValue', 'section', 'collapsed']"
    />

    <p>
      An app with parts of its own, such as analytics, security and settings, gives each part as a section with its rows. The sections are in a Material rail and the rows of the current one beside it, in a list as in a Material drawer: groups with a heading that fold with <code>collapsible</code>, rows that fold out, a count at the end. <code>v-model</code> is the selected row, <code>v-model:section</code> the section; a row chosen in another section shows that one. The button at the top folds the rows away and leaves the rail, whose sections then open their rows in a menu. A section with <code>end</code> is at the bottom of the rail, such as settings, and <code>account</code> is who is signed in, below everything: an avatar with a menu of <code>items</code>.
    </p>
    <DocsDemo name="sidebar/Basic" />

    <DocsSection title="Without sections">
      <p>
        <code>items</code> is one list. Folded, it is a rail of icons: a name is a tooltip and the rows inside a row a menu. The <code>account</code> is a row with the name at the bottom, and its avatar when folded.
      </p>
      <DocsDemo name="sidebar/Items" />
    </DocsSection>

    <DocsSection title="Collapsed">
      <p>
        <code>v-model:collapsed</code> folds it from outside too, such as from a button in the app bar. The layouts will keep it between visits.
      </p>
      <DocsDemo name="sidebar/Collapsed" />
    </DocsSection>

    <DocsSection title="On any page">
      <p>
        It does not decide what the app around it looks like. <code>plain</code> is part of what it is on, for a page in a box beside it. <code>bordered</code> has a line at its end, <code>filled</code> a colour of its own.
      </p>
      <DocsDemo name="sidebar/Variants" />
    </DocsSection>

    <DocsSection title="Text size">
      <p>
        <code>font-size</code> and <code>icon-size</code> are the text and the icons of the rows, <code>rail-font-size</code> and <code>rail-icon-size</code> those of the rail, whose pill grows with its icon. A number is pixels at the usual root size, written in <code>rem</code>. Without them the rows follow <code>size</code> and the rail is 12 and 24, as in the spec.
      </p>
      <DocsDemo name="sidebar/Text" />
    </DocsSection>

    <DocsSection title="Header and footer">
      <p>
        The <code>header</code> holds the app or the project to switch, the <code>footer</code> what stays below the rows, such as a setup list. Both know whether it is <code>collapsed</code>. <code>rail-header</code> and <code>rail-footer</code> are on the rail.
      </p>
      <DocsDemo name="sidebar/Slots" />
    </DocsSection>

    <DocsApi component="MSidebar" />
  </DocsPage>
</template>
