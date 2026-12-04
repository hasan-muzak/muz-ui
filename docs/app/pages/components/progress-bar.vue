<template>
  <DocsPage
    title="Progress bar"
    description="How far something is, as a line."
    component="MProgressBar"
  >
    <DocsPlayground component="MProgressBar" :initial="{ value: 60, label: 'Importing', showValue: true }" />

    <DocsSection title="Known and unknown">
      <p>
        Give it a <code>value</code> up to <code>max</code>. Without one it keeps moving, for when nobody knows how long it takes.
      </p>
      <DocsDemo name="progress-bar/Basic" />
    </DocsSection>

    <DocsSection title="Label and value">
      <p>
        <code>valueText</code> replaces the percentage, also for screen readers.
      </p>
      <DocsDemo name="progress-bar/Label" />
    </DocsSection>

    <DocsSection title="Buffer">
      <p>
        <code>buffer</code> is how far it has been prepared.
      </p>
      <DocsDemo name="progress-bar/Buffer" />
    </DocsSection>

    <DocsSection title="Colours">
      <DocsDemo name="progress-bar/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="progress-bar/Sizes" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Say what it is about with <code>label</code> or <code>aria-label</code>. Without animations, an unknown value is a striped bar, because one that stands still would look like a value.
      </p>
    </DocsSection>

    <DocsApi component="MProgressBar" />
  </DocsPage>
</template>
