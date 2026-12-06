<template>
  <DocsPage
    title="Badge"
    description="A short label for a status, a count or something new."
    component="MBadge"
  >
    <DocsPlayground component="MBadge" :initial="{ label: 'Active' }" />

    <p>
      A badge is text that cannot be pressed. For a label that can be removed use a <NuxtLink to="/components/tag">tag</NuxtLink>, and for something to press a <NuxtLink to="/components/chip">chip</NuxtLink> or a button.
    </p>

    <DocsSection title="Variants">
      <DocsDemo name="badge/Variants" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        Say the status in words too, because not everyone can tell the colours apart.
      </p>
      <DocsDemo name="badge/Colors" />
    </DocsSection>

    <DocsSection title="Status">
      <p>
        <code>dot</code> adds a dot in the accent colour. <code>icon</code> takes any Material Symbols name.
      </p>
      <DocsDemo name="badge/Status" />
    </DocsSection>

    <DocsSection title="In text and buttons">
      <DocsDemo name="badge/InText" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="badge/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="badge/Radius" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>dot</code>, <code>icon</code> and <code>label</code>.
      </p>
      <DocsDemo name="badge/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <DocsDemo name="badge/Customization" />
    </DocsSection>

    <DocsApi component="MBadge" />
  </DocsPage>
</template>
