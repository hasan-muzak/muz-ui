<template>
  <DocsPage
    title="Chip"
    description="A small control for filters, suggestions and actions that belong to the content."
    component="MChip"
  >
    <DocsPlayground component="MChip" :initial="{ label: 'Add to calendar', icon: 'event' }" />

    <p>
      Chips come in groups and change with the content. For the main action of a page use a <NuxtLink to="/components/button">button</NuxtLink>, and for a label that does nothing a <NuxtLink to="/components/tag">tag</NuxtLink>.
    </p>

    <DocsSection title="Actions">
      <p>
        A chip is a button, or a link with <code>href</code>.
      </p>
      <DocsDemo name="chip/Actions" />
    </DocsSection>

    <DocsSection title="Filters">
      <p>
        With <code>v-model</code> a chip is a checkbox.
      </p>
      <DocsDemo name="chip/Toggle" />

      <DocsSection title="Several" :level="3">
        <p>
          <code>MChipGroup</code> with <code>multiple</code> keeps a list of values. <code>max</code> limits how many. Pass <code>options</code>, or put <code>MChip</code>s with a <code>value</code> inside.
        </p>
        <DocsDemo name="chip/Multiple" />
      </DocsSection>

      <DocsSection title="One" :level="3">
        <p>
          Without <code>multiple</code> the value is a single one. Pressing the selected chip again clears it, unless the group is <code>required</code>.
        </p>
        <DocsDemo name="chip/Single" />
      </DocsSection>

      <DocsSection title="Counts" :level="3">
        <p>
          <code>#optionTrailing</code> goes after the text. On a single chip it is <code>#trailing</code>.
        </p>
        <DocsDemo name="chip/Counts" />
      </DocsSection>

      <DocsSection title="With a popover" :level="3">
        <p>
          <code>active</code> makes a button look selected, for a filter that is set somewhere else.
        </p>
        <DocsDemo name="chip/Dropdown" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Removable">
      <p>
        <code>removable</code> adds a button that asks to remove the chip. Take it out of your data on <code>@remove</code>.
      </p>
      <DocsDemo name="chip/Removable" />
    </DocsSection>

    <DocsSection title="Pictures">
      <DocsDemo name="chip/Avatars" />
    </DocsSection>

    <DocsSection title="One row">
      <p>
        <code>layout="scroll"</code> keeps a long group in one row that scrolls sideways.
      </p>
      <DocsDemo name="chip/Scroll" />
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="chip/Variants" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        Without <code>color</code> a chip is grey, with the primary colour on its icon. With it, the whole chip takes the colour.
      </p>
      <DocsDemo name="chip/Colors" />

      <DocsSection title="Filters in colour" :level="3">
        <p>
          A filter shows its colour when it is selected. A <code>tonal</code> one has a tint before that.
        </p>
        <DocsDemo name="chip/SelectedColors" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="chip/States" />
    </DocsSection>

    <DocsSection title="Loading">
      <p>
        <code>loading</code> shows a spinner and blocks changes. On a group, the spinner is on the chip that was just changed.
      </p>
      <DocsDemo name="chip/Loading" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="chip/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="chip/Radius" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="chip/Animation" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>checked-icon</code> replaces the check mark, or removes it with <code>false</code>. <code>class</code> and <code>style</code> go to the root, other attributes and listeners to the button, link or input. <code>ui</code> reaches the other parts.
      </p>
      <DocsDemo name="chip/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Chips that can be selected are native checkboxes and radio buttons, so Space, arrow keys, form submission and reset work, also before the page is hydrated. Name a group with <code>label</code> or <code>aria-label</code>.
      </p>
      <p>
        The remove button is read with the text of its chip. Delete and Backspace on the chip do the same, and afterwards focus goes to the next one.
      </p>
      <p>
        Without a check mark, the selection shows in colour only. Keep it for variants whose selected colour is much darker, such as <code>tonal</code>.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>action</code>, <code>leading</code>, <code>iconBox</code>, <code>icon</code>, <code>check</code>, <code>label</code>, <code>trailingIcon</code>, and the parts inside it under their names: <code>avatarInitials</code>, <code>removeIcon</code>, <code>ripple</code>. On <code>MChipGroup</code>, <code>chip</code> and <code>chipLabel</code> and the like reach every chip in it, also those of the default slot; an option's own <code>ui</code> comes after them.
      </p>
      <DocsDemo name="chip/Styling" />
    </DocsSection>

    <DocsApi component="MChip" />
    <DocsApi component="MChipGroup" secondary />
  </DocsPage>
</template>
