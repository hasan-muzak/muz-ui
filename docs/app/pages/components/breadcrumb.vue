<template>
  <DocsPage
    title="Breadcrumb"
    description="The way from the top of an app to the current page."
    component="MBreadcrumb"
  >
    <DocsPlayground
      component="MBreadcrumb"
      :initial="{ items: [{ label: 'Home', icon: 'home', iconOnly: true, to: '/' }, { label: 'Projects', to: '/' }, { label: 'Website', to: '/' }, { label: 'Settings', to: '/' }, { label: 'Domains' }] }"
    />

    <DocsDemo name="breadcrumb/Basic" />

    <p>
      Give it the pages as <code>items</code>, the current one last. That one is text and not a link. <code>to</code> goes through the app's router, <code>href</code> is a plain link.
    </p>

    <DocsSection title="Icons">
      <p>
        <code>iconOnly</code> hides the text, except from screen readers.
      </p>
      <DocsDemo name="breadcrumb/Icons" />
    </DocsSection>

    <DocsSection title="Separator">
      <DocsDemo name="breadcrumb/Separators" />
    </DocsSection>

    <DocsSection title="Long ways">
      <p>
        With <code>max</code> the pages in the middle go into a menu. The first and the last ones stay. A text that is too long is cut, and the rest wraps on small screens.
      </p>
      <DocsDemo name="breadcrumb/Max" />
    </DocsSection>

    <DocsSection title="Switching">
      <p>
        <code>#after</code> puts something behind each page. It receives <code>current</code>.
      </p>
      <DocsDemo name="breadcrumb/Switcher" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="breadcrumb/Sizes" />
    </DocsSection>

    <DocsApi component="MBreadcrumb" />
  </DocsPage>
</template>
