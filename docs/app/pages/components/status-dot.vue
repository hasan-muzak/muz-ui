<template>
  <DocsPage
    title="Status dot"
    description="A small dot in the colour of a state, with or without its name."
    component="MStatusDot"
  >
    <DocsPlayground component="MStatusDot" :initial="{ label: 'Operational' }" />

    <DocsDemo name="status-dot/Basic" />

    <p>
      A dot says how something is at a glance: a service, a deploy, a person. Without <code>label</code> screen readers hear the name of its <code>status</code>, so the dot alone is never silent. A row of them over time is a <NuxtLink to="/components/status-tracker">status tracker</NuxtLink>, which colours the states the same.
    </p>

    <DocsSection title="Statuses">
      <p>
        <code>status</code> is one of <code>operational</code>, <code>degraded</code>, <code>down</code>, <code>maintenance</code> and <code>unknown</code>, each with its colour. <code>color</code> takes any accent family in its place. Say the state in words too, because not everyone can tell the colours apart.
      </p>
      <DocsDemo name="status-dot/Statuses" />
    </DocsSection>

    <DocsSection title="Pulse">
      <p>
        <code>pulse</code> sends a ring out from the dot, for something live or happening now. It is not there with animations off or when the system asks for less motion: the dot alone says the same.
      </p>
      <DocsDemo name="status-dot/Pulse" />
    </DocsSection>

    <DocsSection title="With a label">
      <p>
        The label takes the colour of the text around it, so the dot fits in a button or a tooltip as well. The default slot takes markup.
      </p>
      <DocsDemo name="status-dot/WithLabel" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="status-dot/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>indicator</code> (which holds the dot and its pulse, and sets their size), <code>dot</code>, <code>pulse</code> and <code>label</code>.
      </p>
      <DocsDemo name="status-dot/Styling" />
    </DocsSection>

    <DocsApi component="MStatusDot" />
  </DocsPage>
</template>
