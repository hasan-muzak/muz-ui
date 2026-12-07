<template>
  <DocsPage
    title="Page header"
    description="The top of a page: where it is, its title, and what can be done on it."
    component="MPageHeader"
  >
    <DocsPlayground
      component="MPageHeader"
      :initial="{ title: 'Invoices', description: 'Everything billed this year, newest first.' }"
      :slots="{ actions: '<MButton icon=&quot;add&quot;>New invoice</MButton>' }"
      :hide="['back', 'breadcrumb']"
    />

    <p>
      The title is the page's <code>h1</code>, one step larger than a card's. The actions are at the end, and go below the title when there is no room beside it.
    </p>
    <DocsDemo name="page-header/Basic" />

    <DocsSection title="A page of one thing">
      <p>
        <code>breadcrumb</code> is the way to the page, <code>back</code> a button that goes one step up: a route for the router, or an address. <code>meta</code> is beside the title, such as its state.
      </p>
      <DocsDemo name="page-header/Detail" />
    </DocsSection>

    <DocsSection title="With tabs">
      <p>
        What is in the default slot is below the rest: tabs, filters, a search. <code>icon</code> is in a box of <code>color</code>.
      </p>
      <DocsDemo name="page-header/Tabs" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> is the title's: 12px (<code>xs</code>), 14px, 16px, 20px or 24px (<code>xl</code>). <code>level</code> makes it another heading, for a section of a page. A line below it is <code>ui.root</code>: <code>border-b border-outline-variant pb-4</code>.
      </p>
      <DocsDemo name="page-header/Sizes" />
    </DocsSection>

    <DocsSection title="Your own parts">
      <p>
        <code>leading</code> replaces the back button and the icon, such as with an avatar. <code>title</code> and <code>description</code> take markup.
      </p>
      <DocsDemo name="page-header/Slots" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, also those of the breadcrumb and the back button under their names: <code>breadcrumbLink</code> are the links of the breadcrumb, <code>backIcon</code> the arrow of the button. A line below the header is <code>root: 'border-b border-outline-variant pb-4'</code>.
      </p>
      <DocsDemo name="page-header/Styling" />
    </DocsSection>

    <DocsApi component="MPageHeader" />
  </DocsPage>
</template>
