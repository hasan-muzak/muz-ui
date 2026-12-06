<template>
  <DocsPage
    title="Section header"
    description="The heading of a landing section: eyebrow, title, description and actions."
    component="MSectionHeader"
  >
    <DocsPlayground
      component="MSectionHeader"
      :initial="{ eyebrow: 'Platform', title: 'Everything between git push and a page that loads', description: 'Builds, previews and a network, in one place.', class: 'w-full' }"
      :slots="{ actions: '<MButton>Start for free</MButton>' }"
    />

    <p>
      Every landing block starts with one, so they all look alike. The title is an <code>h2</code> in <code>--mz-font-display</code>; its size follows the header's own width. <code>align="center"</code> centres it, <code>layout="split"</code> puts the description and actions beside the title on a wide page.
    </p>
    <DocsDemo name="section-header/Basic" />

    <DocsSection title="Sizes">
      <p>
        The <code>title</code> slot keeps the heading and takes any text, such as a part in the tone's colour (<code>text-tone</code>).
      </p>
      <DocsDemo name="section-header/Sizes" />
    </DocsSection>

    <DocsSection title="An accent in the title">
      <p>
        <code>highlight</code> names words of the title to set in the header's colour: its own <code>color</code>, else the frame's. <code>MHero</code> takes the same prop. A title that does not have the words is drawn as it is.
      </p>
      <DocsDemo name="section-header/Highlight" />
    </DocsSection>

    <DocsSection title="Looks">
      <p>
        The eyebrow is a mono label with a bar of the tone in <code>lined</code>, a coloured word in <code>plain</code>, a pill in <code>cards</code> and <code>soft</code>, and spaced capitals in <code>contrast</code>, whose title is heavier.
      </p>
      <DocsDemo name="section-header/Looks" />
    </DocsSection>

    <DocsApi component="MSectionHeader" />
  </DocsPage>
</template>
