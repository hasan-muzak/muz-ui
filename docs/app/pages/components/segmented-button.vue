<template>
  <DocsPage
    title="Segmented button"
    description="Two to five options side by side in one control: pick one, or several."
    component="MSegmentedButton"
  >
    <DocsPlayground
      component="MSegmentedButton"
      :initial="{ options: [{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }], modelValue: 'week', required: true }"
      :hide="['options', 'modelValue']"
    />

    <p>
      Use it to switch a view, a range or a unit, where every option fits in a word or an icon. For more options, or longer ones, use a <NuxtLink to="/components/chip">chip group</NuxtLink> or a <NuxtLink to="/components/select">select</NuxtLink>; to move between parts of a page, <NuxtLink to="/components/tabs">tabs</NuxtLink>.
    </p>

    <DocsSection title="One">
      <p>
        <code>v-model</code> is the <code>value</code> of the selected option. Pressing it again clears it, unless the control is <code>required</code>, which Material asks for when one option is always in effect.
      </p>
      <DocsDemo name="segmented-button/Basic" />
    </DocsSection>

    <DocsSection title="Tonal">
      <p>
        <code>variant="tonal"</code> puts the segments on a tinted track, without lines between them, and fills the selected one with the colour. With <code>radius="full"</code> the track and the segments are fully round.
      </p>
      <DocsDemo name="segmented-button/Tonal" />
    </DocsSection>

    <DocsSection title="Several">
      <p>
        With <code>multiple</code>, <code>v-model</code> is a list, and each segment turns on and off by itself. <code>required</code> keeps the last one.
      </p>
      <DocsDemo name="segmented-button/Multiple" />
    </DocsSection>

    <DocsSection title="Icons">
      <p>
        A selected segment shows a check mark, in the place of its icon. A segment with an icon and no text keeps its icon, and needs an <code>ariaLabel</code>. <code>checked-icon</code> changes the mark, or removes it with <code>false</code>.
      </p>
      <DocsDemo name="segmented-button/Icons" />
    </DocsSection>

    <DocsSection title="Full width">
      <p>
        <code>block</code> fills the container, with segments of equal width.
      </p>
      <DocsDemo name="segmented-button/Block" />
    </DocsSection>

    <DocsSection title="Disabled">
      <p>
        <code>disabled</code> on an option turns off that segment, on the control all of them.
      </p>
      <DocsDemo name="segmented-button/Disabled" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        A selected segment is in the container colour of <code>color</code>, <code>secondary</code> unless you choose another.
      </p>
      <DocsDemo name="segmented-button/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        The heights are those of buttons and fields, so it lines up with them in a toolbar.
      </p>
      <DocsDemo name="segmented-button/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="segmented-button/Radius" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        One option is a radio group of radio buttons, several a group of toggle buttons with <code>aria-pressed</code>. The control is one tab stop: focus goes to the selected segment, the arrow keys move between segments and skip the disabled ones, and Space or Enter presses. Name it with <code>aria-label</code>.
      </p>
      <p>
        With <code>name</code> the value is sent with a form, one field per selected option.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>segment</code>, <code>check</code>, <code>icon</code>, <code>label</code>, and each segment's state layer under <code>ripple</code> and <code>rippleWave</code>. An option's own <code>ui</code> comes after them. <code>#optionLabel</code> replaces the text of each segment.
      </p>
      <DocsDemo name="segmented-button/Styling" />
    </DocsSection>

    <DocsApi component="MSegmentedButton" />
  </DocsPage>
</template>
