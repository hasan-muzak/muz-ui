<template>
  <DocsPage
    title="Tooltip"
    description="A few words about an element, shown on hover and keyboard focus."
    component="MTooltip"
  >
    <DocsPlayground
      component="MTooltip"
      :initial="{ text: 'Share with your team' }"
      :slots="{ default: '<MButton>Share</MButton>' }"
    />

    <p>
      Touch screens have no hover, so a tooltip may only repeat or add to what is already clear. Anything people need belongs on the page.
    </p>

    <DocsSection title="Basic">
      <p>
        Wrap one element. After the first tooltip, the next ones open without a delay.
      </p>
      <DocsDemo name="tooltip/Basic" />
    </DocsSection>

    <DocsSection title="Position">
      <p>
        <code>side</code> is a preference: the tooltip moves to the opposite side when there is no room.
      </p>
      <DocsDemo name="tooltip/Sides" />

      <DocsSection title="Alignment" :level="3">
        <DocsDemo name="tooltip/Align" />
      </DocsSection>

      <DocsSection title="Arrow" :level="3">
        <DocsDemo name="tooltip/Arrow" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="tooltip/Variants" />
    </DocsSection>

    <DocsSection title="Content">
      <p>
        The <code>content</code> slot takes markup, such as a shortcut. Nothing in it can be clicked.
      </p>
      <DocsDemo name="tooltip/Content" />
    </DocsSection>

    <DocsSection title="Delay">
      <p>
        Keyboard focus always opens a tooltip at once. Change the delay for the whole app with <code>defaults: { MTooltip: { delay: 300 } }</code>.
      </p>
      <DocsDemo name="tooltip/Delay" />
    </DocsSection>

    <DocsSection title="On a disabled button">
      <p>
        A disabled button gets no hover or focus. Wrap it in an element that does.
      </p>
      <DocsDemo name="tooltip/Disabled" />
    </DocsSection>

    <DocsSection title="With other components">
      <p>
        Attributes and listeners go to the wrapped element, so a button with a tooltip can be the <code>#trigger</code> of a dialog or drawer.
      </p>
      <DocsDemo name="tooltip/Trigger" />
    </DocsSection>

    <DocsSection title="Controlled">
      <DocsDemo name="tooltip/Controlled" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="tooltip/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        <code>elevation</code> is the depth of the shadow, from <code>0</code> to <code>5</code>, and <code>bordered</code> turns the line around it on or off.
      </p>
      <DocsDemo name="tooltip/Elevation" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="tooltip/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches its <code>root</code> and its <code>arrow</code>.
      </p>
      <DocsDemo name="tooltip/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> goes to the tooltip itself.
      </p>
      <DocsDemo name="tooltip/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        The tooltip describes its element; it does not name it. A button with only an icon still needs an <code>aria-label</code>.
      </p>
      <p>
        Escape closes the tooltip and nothing else, also inside a dialog. The pointer can move onto the tooltip without closing it.
      </p>
    </DocsSection>

    <DocsApi component="MTooltip" />
  </DocsPage>
</template>
