<template>
  <DocsPage
    title="Radio"
    description="One choice out of a few, all visible."
    component="MRadioGroup"
  >
    <DocsPlayground
      component="MRadioGroup"
      :initial="{ label: 'Backups', modelValue: 'daily' }"
      :controls="{ modelValue: { kind: 'text' } }"
      :slots="{ default: `<MRadio value=&quot;daily&quot; label=&quot;Daily&quot; sublabel=&quot;(recommended)&quot; description=&quot;One copy a day.&quot; />\n<MRadio value=&quot;hourly&quot; label=&quot;Hourly&quot; badge=&quot;New&quot; description=&quot;24 copies a day.&quot; />` }"
    />

    <p>
      Use radio buttons for two to about six options. For more, a select takes less room. For something that is on or off, use a checkbox.
    </p>

    <DocsSection title="Basic">
      <p>
        <code>MRadioGroup</code> holds the selected value. Pass <code>options</code>, or put <code>MRadio</code>s inside. Without a value nothing is selected.
      </p>
      <DocsDemo name="radio/Basic" />
    </DocsSection>

    <DocsSection title="Label">
      <p>
        A radio button takes the same text as a checkbox: <code>label</code>, <code>sublabel</code>, <code>badge</code>, <code>description</code>, and links or buttons in <code>#actions</code>.
      </p>
      <DocsDemo name="radio/Label" />

      <DocsSection title="Control at the end" :level="3">
        <DocsDemo name="radio/Position" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Cards">
      <p>
        <code>variant="card"</code> makes the whole card the target. With <code>options</code>, the slots receive the <code>option</code> with your own fields.
      </p>
      <DocsDemo name="radio/Cards" />
    </DocsSection>

    <DocsSection title="Horizontal">
      <DocsDemo name="radio/Horizontal" />
    </DocsSection>

    <DocsSection title="Disabled">
      <DocsDemo name="radio/Disabled" />
    </DocsSection>

    <DocsSection title="Invalid">
      <DocsDemo name="radio/Invalid" />
    </DocsSection>

    <DocsSection title="In a form">
      <p>
        With a <code>name</code> the value is part of a submitted form. The browser checks <code>required</code>, and a reset goes back to the first value.
      </p>
      <DocsDemo name="radio/Form" />
    </DocsSection>

    <DocsSection title="Loading">
      <p>
        <code>loading</code> shows a spinner and blocks changes. Unlike <code>disabled</code> it keeps keyboard focus and stays part of a submitted form, so it suits a choice that is saved at once. On a group, the spinner is on the choice that was just changed.
      </p>
      <DocsDemo name="radio/Loading" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> changes the text, the spacing and the control.
      </p>
      <DocsDemo name="radio/Sizes" />

      <DocsSection title="Control size" :level="3">
        <p>
          <code>control-size</code> changes the circle and leaves the text alone. It has two more steps, <code>xs</code> and <code>xl</code>.
        </p>
        <DocsDemo name="radio/ControlSize" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Colour">
      <DocsDemo name="radio/Colors" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="radio/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part of a radio button. A group passes parts to every option under <code>option</code>, as <code>optionLabel</code> or <code>optionControl</code>.
      </p>
      <DocsDemo name="radio/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> goes to the root, other attributes and listeners to the native input. <code>ui</code> reaches the other parts.
      </p>
      <DocsDemo name="radio/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Tab moves to the selected radio button, and the arrow keys select the next or previous one. The group needs a <code>label</code> or an <code>aria-label</code>.
      </p>
      <p>
        Radio buttons stay round in <code>sharp</code> mode, so they cannot be mistaken for checkboxes.
      </p>
    </DocsSection>

    <DocsApi component="MRadioGroup" />
    <DocsApi component="MRadio" secondary />
  </DocsPage>
</template>
