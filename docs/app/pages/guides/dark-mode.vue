<template>
  <DocsPage
    title="Light and dark"
    description="Every colour has a light and a dark value; the visitor's choice is remembered and applied before the page paints."
  >
    <p>
      Colours are CSS <code>light-dark()</code> pairs. Switching only changes <code>color-scheme</code> on the page, so it costs nothing and needs no <code>dark:</code> classes anywhere.
    </p>

    <DocsSection title="Let the visitor choose">
      <p>
        <code>useColorScheme()</code> reads and changes the scheme and stores the choice. <code>preference</code> is <code>'light'</code>, <code>'dark'</code> or <code>'auto'</code>.
      </p>
      <DocsCode file="dark/toggle.vue" title="ColorSchemeButton.vue" />
    </DocsSection>

    <DocsSection title="Part of a page">
      <p>
        A provider forces one scheme for what is inside, such as a dark sidebar in a light app.
      </p>
      <DocsCode file="dark/provider.vue" />
    </DocsSection>

    <DocsSection title="No flash">
      <p>
        A small script in the head reads the stored choice before the page paints, so a server-rendered page opens in the right scheme. The default for new visitors is <code>scheme</code> in the <NuxtLink to="/guides/configuration">configuration</NuxtLink>.
      </p>
    </DocsSection>
  </DocsPage>
</template>
