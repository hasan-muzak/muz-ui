<template>
  <DocsPage
    title="Copy button"
    description="Copies a value, and says so."
    component="MCopyButton"
  >
    <DocsPlayground
      component="MCopyButton"
      :initial="{ value: 'sk_live_51Hx9Q2eZvKYlo2C4kQ', label: 'Copy API key' }"
    />

    <p>
      Pressed, it shows a check for <code>duration</code> and a screen reader hears <code>copiedLabel</code>. An icon alone has a tooltip with <code>label</code>, which also says it copied. On a page without HTTPS, such as an app on a local network, it copies the old way.
    </p>
    <DocsDemo name="copy-button/Basic" />

    <DocsSection title="In a field">
      <p>
        At the end of a read-only field, for links and keys. <code>value</code> can be a function, which is called when it is pressed.
      </p>
      <DocsDemo name="copy-button/Field" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code> and <code>button</code>, the button's own parts under its name (<code>buttonIcon</code>, <code>buttonLabel</code>, <code>buttonRipple</code>), and the tooltip's (<code>tooltip</code>, <code>tooltipArrow</code>).
      </p>
      <DocsDemo name="copy-button/Styling" />
    </DocsSection>

    <DocsApi component="MCopyButton" />
  </DocsPage>
</template>
