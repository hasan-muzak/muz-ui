<template>
  <DocsPage
    title="App bar"
    description="The bar at the top of a page: a button for the navigation, the title and actions."
    component="MAppBar"
  >
    <DocsPlayground component="MAppBar" :initial="{ title: 'Invoices' }" />

    <p>
      Material's small top app bar, as tight as the other controls. In an <code>MAppLayout</code> with a navigation it has a button that opens the navigation's drawer when the layout is narrow; elsewhere that button is not there.
    </p>
    <DocsDemo name="app-bar/Basic" />

    <DocsSection title="Your own parts">
      <p>
        The default slot replaces the title, such as with a breadcrumb or a search; <code>leading</code> the button, such as with a way back; <code>actions</code> is at the end.
      </p>
      <DocsDemo name="app-bar/Slots" />
    </DocsSection>

    <DocsApi component="MAppBar" />
  </DocsPage>
</template>
