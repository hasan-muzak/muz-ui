<template>
  <DocsPage
    title="Skeleton"
    description="The shape of something that is still loading."
    component="MSkeleton"
  >
    <DocsPlayground component="MSkeleton" :initial="{ lines: 3 }" />

    <p>
      Use it where you know what will be there. For an action that takes a moment, use the <code>loading</code> of the button.
    </p>

    <DocsSection title="Shapes">
      <p>
        The size of a <code>box</code> and a <code>circle</code> comes from classes.
      </p>
      <DocsDemo name="skeleton/Shapes" />
    </DocsSection>

    <DocsSection title="In place of text">
      <p>
        <code>text</code> is as tall as a line of the text around it. Put it where the text will be, and nothing moves when it arrives.
      </p>
      <DocsDemo name="skeleton/Text" />
    </DocsSection>

    <DocsSection title="Over something">
      <p>
        With something in the slot, the skeleton is as large as that and covers it. Set <code>loading</code> to <code>false</code> to show it. The slot is rendered in both cases, so it has to do without the data.
      </p>
      <DocsDemo name="skeleton/Cover" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        Both stop when animations are off and when the visitor asked the system for less motion.
      </p>
      <DocsDemo name="skeleton/Animations" />
    </DocsSection>

    <DocsSection title="Cards and lists">
      <p>
        There are no ready-made cards or tables, because they would never be the size of yours. Use your own layout and replace what is in it.
      </p>
      <DocsDemo name="skeleton/Patterns" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Skeletons are hidden from screen readers. Give one of them a <code>label</code>, and it is announced once.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>bar</code> (one line, or the box or circle) and <code>content</code>, what is in the slot.
      </p>
      <DocsDemo name="skeleton/Styling" />
    </DocsSection>

    <DocsApi component="MSkeleton" />
  </DocsPage>
</template>
