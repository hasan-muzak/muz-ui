<template>
  <DocsPage
    title="Switch"
    description="Turns one thing on or off, at once."
    component="MSwitch"
  >
    <DocsPlayground
      component="MSwitch"
      :initial="{ label: 'Daily backups', description: 'One copy a day, kept for a week.', checkedIcon: 'check', uncheckedIcon: 'close' }"
    />

    <p>
      A switch takes effect when it is pressed, like a light switch. In a form with a send button, use a checkbox.
    </p>

    <DocsSection title="Basic">
      <DocsDemo name="switch/Basic" />
    </DocsSection>

    <DocsSection title="Track">
      <p>
        <code>track="thin"</code> puts a larger thumb on a thin track. The default is <code>inset</code>, with the thumb in the track. With the ripple on, as in the Material theme, a thin switch also has a circle around the thumb on hover.
      </p>
      <DocsDemo name="switch/Track" />
      <p>
        To use it everywhere, set it on the provider: <code>:defaults="{ MSwitch: { track: 'thin' } }"</code>.
      </p>
    </DocsSection>

    <DocsSection title="Icons">
      <p>
        <code>checked-icon</code> and <code>unchecked-icon</code> take any Material Symbols name. Each works without the other.
      </p>
      <DocsDemo name="switch/Icons" />

      <DocsSection title="Text" :level="3">
        <p>
          <code>checked-text</code> and <code>unchecked-text</code> are for one short word. The switch is as wide as the longer one, so it does not move. A thin track has no room for text and leaves it out.
        </p>
        <DocsDemo name="switch/Text" />
      </DocsSection>

      <DocsSection title="Thumb slot" :level="3">
        <p>
          <code>#thumb</code> takes anything else and receives <code>checked</code>.
        </p>
        <DocsDemo name="switch/Thumb" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Label">
      <p>
        A switch takes the same text as a checkbox.
      </p>
      <DocsDemo name="switch/Label" />

      <DocsSection title="Settings" :level="3">
        <p>
          <code>control-position="end"</code> lines the switches up at the end of the row.
        </p>
        <DocsDemo name="switch/Settings" />
      </DocsSection>

      <DocsSection title="Cards" :level="3">
        <DocsDemo name="switch/Cards" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="switch/States" />
    </DocsSection>

    <DocsSection title="Loading">
      <p>
        <code>loading</code> shows a spinner and blocks changes. Unlike <code>disabled</code> it keeps keyboard focus and stays part of a submitted form, so it suits a choice that is saved at once.
      </p>
      <DocsDemo name="switch/Loading" />

      <DocsSection title="Asking first" :level="3">
        <p>
          Bind <code>:model-value</code> instead of <code>v-model</code>, and the switch moves only when you change the value.
        </p>
        <DocsDemo name="switch/Confirm" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> changes the text, the spacing and the control.
      </p>
      <DocsDemo name="switch/Sizes" />

      <DocsSection title="Control size" :level="3">
        <p>
          <code>control-size</code> changes the switch and leaves the text alone. It has two more steps, <code>xs</code> and <code>xl</code>.
        </p>
        <DocsDemo name="switch/ControlSize" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Colour">
      <DocsDemo name="switch/Colors" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        <code>radius</code> changes the switch, or the container of a card.
      </p>
      <DocsDemo name="switch/Radius" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="switch/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>rail</code>, <code>thumb</code>, <code>checkedIcon</code>, <code>uncheckedIcon</code>, <code>checkedText</code>, <code>uncheckedText</code>, <code>label</code> and more.
      </p>
      <DocsDemo name="switch/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> goes to the root, other attributes and listeners to the native input. <code>ui</code> reaches the other parts.
      </p>
      <DocsDemo name="switch/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        It is a native checkbox with the role of a switch, so Tab, Space, form submission and reset work, also before the page is hydrated. Screen readers say "on" or "off"; icons and text inside the switch are not read.
      </p>
      <p>
        Let the label name the thing, not the state: "Daily backups", not "Daily backups are on".
      </p>
    </DocsSection>

    <DocsApi component="MSwitch" />
  </DocsPage>
</template>
