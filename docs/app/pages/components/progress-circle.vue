<template>
  <DocsPage
    title="Progress circle"
    description="How far something is, as a circle."
    component="MProgressCircle"
  >
    <DocsPlayground component="MProgressCircle" :initial="{ value: 60, size: 'lg', showValue: true }" />

    <DocsSection title="Known and unknown">
      <p>
        Give it a <code>value</code> up to <code>max</code>. Without one it keeps moving, for when nobody knows how long it takes.
      </p>
      <DocsDemo name="progress-circle/Basic" />
    </DocsSection>

    <DocsSection title="In the middle">
      <p>
        <code>showValue</code> writes the percentage in it, and the default slot takes anything.
      </p>
      <DocsDemo name="progress-circle/Content" />
    </DocsSection>

    <DocsSection title="Colours">
      <DocsDemo name="progress-circle/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="progress-circle/Sizes" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Say what it is about with <code>aria-label</code>. Without animations, an unknown value is an hourglass, because one that stands still would look like a value.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>svg</code>, <code>track</code>, <code>bar</code>, <code>content</code> and <code>icon</code>, the hourglass while animations are off.
      </p>
      <DocsDemo name="progress-circle/Styling" />
    </DocsSection>

    <DocsApi component="MProgressCircle" />
  </DocsPage>
</template>
