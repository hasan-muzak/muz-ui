<template>
  <DocsPage
    title="Icons"
    description="Material Symbols by name, self-hosted, and cut down to the icons you use."
  >
    <DocsSection title="Use an icon">
      <p>
        Any <a href="https://fonts.google.com/icons" target="_blank" rel="noopener">Material Symbols</a> name works, in <code>MIcon</code> and in every <code>icon</code> prop.
      </p>
      <DocsCode file="icons/use.vue" />
    </DocsSection>

    <DocsSection title="Style and weight">
      <p>
        <code>style</code> is the family: <code>outlined</code> (default), <code>rounded</code> or <code>sharp</code>. <code>styles</code> loads more families for the components that ask for one. <code>weight</code>, <code>grade</code> and <code>fill</code> set the glyphs for the whole app; <code>MIcon</code> and the provider can override them.
      </p>
    </DocsSection>

    <DocsSection title="Ship only what you use">
      <p>
        A whole family is 3 to 5 MB. List the icons in <code>names</code> and the font is cut down to them, in development too, so a missing name shows at once. The icons the library's own components use are always kept.
      </p>
      <DocsCode file="icons/nuxt.config.ts" title="nuxt.config.ts" />
    </DocsSection>
  </DocsPage>
</template>
