<template>
  <DocsPage
    title="Gauge"
    description="One value on a scale, as an arc: how full a disk is, how busy a server, how good a score."
    component="MGauge"
  >
    <DocsPlayground
      component="MGauge"
      :initial="{ value: 62, label: 'CPU', showLimits: true }"
      :hide="['bands', 'format']"
    />

    <DocsDemo name="gauge/Basic" />

    <p>
      The arc fills from <code>min</code> to <code>max</code> up to <code>value</code>, with the value written in the middle and the <code>label</code> below it. It is a <code>meter</code> for screen readers, named by its <code>label</code>. <code>format</code> writes the value and the limits, as options for <code>Intl.NumberFormat</code> or a function, and <code>showLimits</code> writes <code>min</code> and <code>max</code> below the ends. A value past the scale keeps the arc full and still says what it is. For something that gets done, the <NuxtLink to="/components/progress-circle">progress circle</NuxtLink> fits better.
    </p>

    <DocsSection title="Angle">
      <p>
        <code>angle</code> is how wide the arc is, in degrees: a half circle by default, and up to 340. Past a half circle the value sits in its middle; up to it, on the line between its ends.
      </p>
      <DocsDemo name="gauge/Angles" />
    </DocsSection>

    <DocsSection title="Bands and target">
      <p>
        <code>bands</code> split the scale into stretches with their own colours, drawn faintly behind the arc. Each ends at its <code>to</code> and begins where the one before ends. The arc up to the value takes the colour of the band the value is in, and screen readers hear its <code>label</code> after the value. <code>target</code> marks a value across the arc, such as a goal or a limit.
      </p>
      <DocsDemo name="gauge/Bands" />
    </DocsSection>

    <DocsSection title="Slots">
      <p>
        The default slot replaces the value and <code>#label</code> the label. Both receive the <code>value</code>, its <code>text</code>, the <code>fraction</code> of the scale and the <code>band</code> it is in. <code>valueText</code> is text in place of the value, which screen readers read too.
      </p>
      <DocsDemo name="gauge/Slots" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> is the width, from <code>xs</code> to <code>xl</code> or a number, and the text grows with it. <code>thickness</code> is that of the arc, a tenth of the size by default.
      </p>
      <DocsDemo name="gauge/Sizes" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        Without a value the arc is empty and the middle says <code>–</code>. While <code>loading</code>, a skeleton stands in for the value.
      </p>
      <DocsDemo name="gauge/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>dial</code>, <code>svg</code>, <code>track</code>, <code>band</code>, <code>bar</code>, <code>target</code>, <code>content</code>, <code>value</code>, <code>label</code>, <code>limits</code>, <code>limit</code>, and <code>skeleton</code> with the skeleton's own parts under it (<code>skeletonBar</code>).
      </p>
      <DocsDemo name="gauge/Styling" />
    </DocsSection>

    <DocsApi component="MGauge" />
  </DocsPage>
</template>
