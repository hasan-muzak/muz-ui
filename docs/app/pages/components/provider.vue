<template>
  <DocsPage
    title="Provider"
    description="Overrides theme, colour scheme, shape, ripple, icons, default props or tokens for part of the page."
    component="MProvider"
  >
    <p>
      App-wide settings belong in <code>nuxt.config</code> or <code>createMuz()</code>, where they compile to CSS. Use a provider only for exceptions. It renders an element with <code>display: contents</code>, so it adds no box to the layout.
    </p>

    <DocsSection title="Colour scheme">
      <p>
        Forces light or dark for a subtree, such as a dark sidebar in a light app.
      </p>
      <DocsDemo name="provider/Scheme" />
    </DocsSection>

    <DocsSection title="Theme">
      <p>
        Both themes can be on one page when both theme stylesheets are imported.
      </p>
      <DocsDemo name="provider/Theme" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        <code>disable-animation</code> turns off every animation inside: hover fades, ripples, opening and closing. Every component has the same prop, and <code>:disable-animation="false"</code> turns it back on for one of them. For the whole app set <code>disableAnimation: true</code> in the config; for one kind of component use <code>defaults: { MAlert: { disableAnimation: true } }</code>.
      </p>
      <DocsDemo name="provider/Animation" />
      <p>
        When the operating system asks for reduced motion, transitions are off without any setting. To slow down or speed up instead, set the token <code>motion-scale</code>: <code>2</code> is half speed.
      </p>
    </DocsSection>

    <DocsSection title="Language">
      <p>
        <code>locale</code> decides how the <NuxtLink to="/components/number-field">number field</NuxtLink> writes numbers. It is <code>en</code> when not set, and never taken from the browser, because the server does not know that.
      </p>
      <DocsDemo name="number-field/Locales" />
    </DocsSection>

    <DocsSection title="Tokens">
      <p>
        <code>tokens</code> sets design tokens directly, by their name without the <code>--mz-</code> prefix.
      </p>
      <DocsDemo name="provider/Tokens" />
    </DocsSection>

    <DocsSection title="Default props">
      <p>
        <code>defaults</code> changes default props per component, for example <code>radius</code> for every button, or <code>MDialog: { elevation: 0, bordered: true }</code> for dialogs with a line instead of a shadow. A prop passed explicitly still wins.
      </p>
      <DocsDemo name="provider/Defaults" />
    </DocsSection>

    <DocsSection title="Icons and shape">
      <DocsDemo name="provider/Icons" />
    </DocsSection>

    <DocsApi component="MProvider" />
  </DocsPage>
</template>
