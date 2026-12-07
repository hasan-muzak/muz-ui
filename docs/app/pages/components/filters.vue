<template>
  <DocsPage
    title="Filters"
    description="Narrow a list down: a panel of every filter, and a tag for each one that is set."
    component="MFilters"
  >
    <p>
      <code>filters</code> says what can be filtered by; <code>v-model</code> holds the values of those that are set, by key. The button opens a panel with a section for each filter, its own Reset and, at the bottom, Reset all and Apply. Each filter that is set has a tag: pressing it opens that filter alone, its <code>×</code> removes it at once, and Clear all removes them all. Give <code>results</code>, and a screen reader hears how many there are after each change.
    </p>
    <DocsDemo name="filters/Basic" />

    <DocsSection title="Types">
      <p>
        <code>select</code> chooses one option and <code>multiselect</code> several: up to eight are all in sight, more go in a list to search. <code>control</code> chooses for itself: <code>list</code>, <code>select</code> for a dropdown, or <code>search</code> for one to type in. A <code>count</code> beside an option says how many results it has, and one with <code>0</code> cannot be chosen. <code>daterange</code> takes two days, <code>numberrange</code> a minimum and a maximum with a <code>prefix</code> or <code>suffix</code>, <code>boolean</code> a switch, <code>text</code> words. <code>format</code> writes the tag of any of them.
      </p>
    </DocsSection>

    <DocsSection title="Pinned, and at once">
      <p>
        A <code>pinned</code> filter also has a tag while it is not set, which adds it, as Stripe's do. <code>mode="instant"</code> changes the values with every choice: without Apply, for filters whose results come back fast. With <code>apply</code>, the default, nothing changes until Apply, and closing the panel forgets what was chosen.
      </p>
      <DocsDemo name="filters/Pinned" />
    </DocsSection>

    <DocsSection title="Many filters">
      <p>
        <code>collapsible</code> makes the sections an accordion. Those that are set start open, with how many of a list are chosen beside the title.
      </p>
      <DocsDemo name="filters/Collapsible" />
    </DocsSection>

    <DocsSection title="Your own control, and the URL">
      <p>
        A <code>custom</code> filter is the <code>#filter-&lt;key&gt;</code> slot, which calls <code>update</code> with the new value; the same slot replaces the control of any filter. A filter with a <code>default</code> has no tag while it is at its default, and Reset goes back to it. <code>filtersToQuery</code> and <code>filtersFromQuery</code> turn the values into a query of the URL and back, so a filtered list can be shared and survives a reload: a list as the same key again, a range as <code>start..end</code>.
      </p>
      <DocsDemo name="filters/Custom" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, and the components inside under their names: <code>trigger</code>, <code>panel</code> (the popover), <code>reset</code>, <code>footerReset</code> and <code>footerApply</code>; <code>chip</code> and <code>add</code> the tags, <code>tagPopover</code>, <code>tagReset</code> and <code>tagApply</code> what opens from a tag, <code>clear</code> the Clear all button. <code>editor</code> is the field of a filter, under the name of its kind: <code>editorRadio</code>, <code>editorCheckbox</code>, <code>editorSelect</code>, <code>editorSearch</code>, <code>editorDates</code>, <code>editorMin</code>, <code>editorMax</code>, <code>editorSwitch</code>, <code>editorText</code>, and <code>editorRange</code> the two fields of a range.
      </p>
      <DocsDemo name="filters/Styling" />
    </DocsSection>

    <DocsApi component="MFilters" />
  </DocsPage>
</template>
