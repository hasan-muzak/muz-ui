<template>
  <DocsPage
    title="Checkbox"
    description="Options that are on or off independently of each other."
    component="MCheckbox"
  >
    <DocsPlayground
      component="MCheckbox"
      :initial="{ label: 'Daily backups', sublabel: '(optional)', badge: 'New', description: 'One copy a day, kept for a week.' }"
      :controls="{ modelValue: { kind: 'boolean' } }"
    />

    <p>
      Use checkboxes for a choice that takes effect when a form is sent, or for selecting several things. Use radio buttons when only one can be chosen.
    </p>

    <DocsSection title="Basic">
      <p>
        Bind <code>v-model</code> to a boolean.
      </p>
      <DocsDemo name="checkbox/Basic" />
    </DocsSection>

    <DocsSection title="Label">
      <p>
        A checkbox takes a <code>label</code>, a quieter <code>sublabel</code>, a <code>badge</code> and a <code>description</code>. A press anywhere on it toggles it, except on links and buttons.
      </p>
      <DocsDemo name="checkbox/Label" />

      <DocsSection title="Slots" :level="3">
        <p>
          Use slots for markup. Put links and buttons of their own in <code>#actions</code>.
        </p>
        <DocsDemo name="checkbox/Slots" />
      </DocsSection>

      <DocsSection title="Control at the end" :level="3">
        <p>
          <code>control-position="end"</code> takes the full width, for a list of settings.
        </p>
        <DocsDemo name="checkbox/Position" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="checkbox/States" />

      <DocsSection title="Invalid" :level="3">
        <p>
          <code>error</code> is announced together with the label.
        </p>
        <DocsDemo name="checkbox/Invalid" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Group">
      <p>
        <code>MCheckboxGroup</code> names a set of checkboxes and keeps a list of the checked values. Pass <code>options</code>, or put <code>MCheckbox</code>es inside. The look set on the group applies to every checkbox, and each can still differ.
      </p>
      <DocsDemo name="checkbox/Group" />

      <DocsSection title="Select all" :level="3">
        <p>
          <code>select-all</code> is the label of a checkbox for all <code>options</code>. Disabled options keep their value.
        </p>
        <DocsDemo name="checkbox/SelectAll" />
      </DocsSection>

      <DocsSection title="Limit" :level="3">
        <DocsDemo name="checkbox/Max" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Cards">
      <p>
        <code>variant="card"</code> makes the whole card the target. <code>columns</code> follows the width of the group, not of the screen.
      </p>
      <DocsDemo name="checkbox/Cards" />
    </DocsSection>

    <DocsSection title="In a table">
      <p>
        Without a group, <code>v-model</code> takes a list as well. Without text, set <code>aria-label</code>; the area that can be pressed is larger than the box.
      </p>
      <DocsDemo name="checkbox/Table" />
    </DocsSection>

    <DocsSection title="Loading">
      <p>
        <code>loading</code> shows a spinner and blocks changes. Unlike <code>disabled</code> it keeps keyboard focus and stays part of a submitted form, so it suits a choice that is saved at once. On a group, the spinner is on the choice that was just changed.
      </p>
      <DocsDemo name="checkbox/Loading" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> changes the text, the spacing and the control.
      </p>
      <DocsDemo name="checkbox/Sizes" />

      <DocsSection title="Control size" :level="3">
        <p>
          <code>control-size</code> changes the box and leaves the text alone. It has two more steps, <code>xs</code> and <code>xl</code>.
        </p>
        <DocsDemo name="checkbox/ControlSize" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Colour">
      <DocsDemo name="checkbox/Colors" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        <code>radius</code> changes the box, or the container of a card.
      </p>
      <DocsDemo name="checkbox/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        These apply to cards.
      </p>
      <DocsDemo name="checkbox/Elevation" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="checkbox/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>control</code>, <code>mark</code>, <code>label</code>, <code>description</code> and more. The badge takes its parts under <code>badge</code> (<code>badgeLabel</code>). A group passes parts to every option under <code>option</code> (<code>optionLabel</code>), and to the one of <code>selectAll</code> under <code>all</code>.
      </p>
      <DocsDemo name="checkbox/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> goes to the root, other attributes and listeners to the native input. <code>ui</code> reaches the other parts.
      </p>
      <DocsDemo name="checkbox/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Every checkbox is a native input, so Tab, Space, form submission, reset and the browser's own validation work. It can be used before the page is hydrated.
      </p>
      <p>
        The label, sublabel and badge are its name. The description and the error are read after it.
      </p>
      <p>
        A required group asks for at least one checked box.
      </p>
    </DocsSection>

    <DocsApi component="MCheckbox" />
    <DocsApi component="MCheckboxGroup" secondary />
  </DocsPage>
</template>
