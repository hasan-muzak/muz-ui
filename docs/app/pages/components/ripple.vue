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

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches both parts: <code>root</code> is the state layer, whose tint is its <code>before:</code>, and <code>wave</code> what spreads from the pointer. Every component with a ripple passes them on as <code>ripple</code> and <code>rippleWave</code>.
      </p>
      <DocsDemo name="ripple/Styling" />
    </DocsSection>

    <DocsApi component="MRipple" />
  </DocsPage>
</template>
