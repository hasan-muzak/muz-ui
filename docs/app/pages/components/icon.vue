<template>
  <DocsPage
    title="Icon"
    description="Material Symbols as a variable font, with fill, weight and grade."
    component="MIcon"
    reference="https://github.com/material-components/material-web/blob/main/docs/components/icon.md"
  >
    <DocsPlayground
      component="MIcon"
      :initial="{ name: 'favorite', size: 48 }"
      :controls="{
        weight: { kind: 'number', min: 100, max: 700, step: 100 },
        grade: { kind: 'number', min: -25, max: 200, step: 25 },
      }"
    />

    <DocsSection title="Names">
      <p>
        Use the snake_case name shown on <a href="https://fonts.google.com/icons" target="_blank" rel="noopener" class="text-primary hover:underline">fonts.google.com/icons</a>. Before shipping an app, list the names you use in <code>icons.names</code> so only those glyphs are downloaded.
      </p>
      <DocsDemo name="icon/Basic" />
    </DocsSection>

    <DocsSection title="Fill, weight and grade">
      <p>
        <code>weight</code> is the stroke thickness (100–700). <code>grade</code> fine-tunes thickness without changing the icon's size (-25 for dark backgrounds, 200 for emphasis). <code>fill</code> switches to the filled glyph. App-wide values are set in <code>icons</code>.
      </p>
      <DocsDemo name="icon/Axes" />
    </DocsSection>

    <DocsSection title="Size">
      <p>
        A number is pixels, a string is any CSS length. Without <code>size</code> the icon is 1.25 times the surrounding text. Optical size follows automatically.
      </p>
      <DocsDemo name="icon/Sizes" />
    </DocsSection>

    <DocsSection title="Families">
      <p>
        Three families exist. Only those listed in the build option <code>icons.styles</code> are loaded.
      </p>
      <DocsDemo name="icon/Styles" />
    </DocsSection>

    <DocsSection title="Styling from a parent">
      <p>
        The axes are inherited custom properties, so a parent can restyle every icon inside it with a class, for example on hover or when selected.
      </p>
      <DocsDemo name="icon/Inherit" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>class</code> and <code>ui.root</code> are merged over the icon's own classes, so <code>text-3xl</code> replaces its size.
      </p>
      <DocsDemo name="icon/Styling" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Icons are decorative by default. Add <code>label</code> when the icon carries meaning on its own.
      </p>
      <DocsDemo name="icon/Label" />
    </DocsSection>

    <DocsApi component="MIcon" />
  </DocsPage>
</template>
