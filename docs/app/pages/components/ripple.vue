<template>
  <DocsPage
    title="Ripple"
    description="Hover and press feedback for any interactive surface."
    component="MRipple"
    reference="https://github.com/material-components/material-web/blob/main/docs/components/ripple.md"
  >
    <DocsSection title="Modes">
      <p>
        Place <code>MRipple</code> inside any element with <code>position: relative</code> and <code>overflow: hidden</code>; it reacts to that parent. The mode normally comes from the app setting; <code>mode</code> overrides it for one control.
      </p>
      <DocsDemo name="ripple/Modes" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        Feedback is drawn in the host's text colour at low opacity, so it is visible on any container.
      </p>
      <DocsDemo name="ripple/Color" />
    </DocsSection>

    <DocsApi component="MRipple" />
  </DocsPage>
</template>
