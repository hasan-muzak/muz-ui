<template>
  <DocsPage
    title="Date field"
    description="A date that can be typed or chosen, with a time when needed."
    component="MDateField"
  >
    <DocsPlayground
      component="MDateField"
      :initial="{ label: 'Date', modelValue: '2026-12-17' }"
      :hide="['name', 'timeZone', 'today', 'messages']"
      :controls="{
        locale: { kind: 'select', options: ['en', 'en-GB', 'tr', 'de', 'ja', 'ar'] },
        step: { kind: 'select', options: [1, 5, 10, 15, 30] },
        firstDay: { kind: 'select', options: [0, 1, 6] },
      }"
    />

    <DocsSection title="Type or choose">
      <p>
        Click the field and type, or press the button to open a <code>MCalendar</code>. The order of day, month and year is that of the language. The value is text, as <code>2026-12-05</code>, or <code>null</code> while a part is missing.
      </p>
      <p>
        A whole date can be pasted, in the order of the language or as <code>2026-12-05</code>. Two digits are enough for the year.
      </p>
      <DocsDemo name="date-field/Basic" />
    </DocsSection>

    <DocsSection title="Date and time">
      <p>
        With <code>time</code> the value is <code>2026-12-05T14:30</code>, what a clock on the wall shows. <code>time-zone</code> makes it a moment, as databases have it, that is shown as it is in that place. <code>local</code> is where the visitor is.
      </p>
      <DocsDemo name="date-field/Time" />
    </DocsSection>

    <DocsSection title="Languages">
      <p>
        <code>locale</code> comes from the provider. <code>format</code> is for one that should be the same everywhere.
      </p>
      <DocsDemo name="date-field/Locales" />
    </DocsSection>

    <DocsSection title="Cancel and apply">
      <p>
        With <code>confirm</code> the value changes when someone presses Apply. With a time that is so when not set. The <code>summary</code>, <code>actions</code> and <code>footer</code> slots replace what is at the bottom.
      </p>
      <DocsDemo name="date-field/Confirm" />
    </DocsSection>

    <DocsSection title="Limits">
      <p>
        What cannot be chosen can still be typed, and then the field says what is wrong once it is left. <code>messages</code> has the texts.
      </p>
      <DocsDemo name="date-field/Limits" />
    </DocsSection>

    <DocsSection title="Forms">
      <p>
        Works in a native form: <code>required</code>, <code>name</code> and reset. <code>unit</code> is for a month or a year.
      </p>
      <DocsDemo name="date-field/Form" />
    </DocsSection>

    <DocsSection title="A button">
      <p>
        Where nobody has to type, a button with a calendar is enough. <code>formatDate</code> writes the date.
      </p>
      <DocsDemo name="date-field/Button" />
    </DocsSection>

    <DocsSection title="Sizes and states">
      <DocsDemo name="date-field/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the field's parts and the panel's: <code>panel</code>, <code>parts</code> and <code>footer</code>. The parts inside take theirs under a name: the popover under <code>panel</code>, the calendar under <code>calendar</code> (<code>calendarDay</code>), the clocks under <code>clock</code> and the footer's buttons under <code>confirm</code> (<code>confirmApply</code>).
      </p>
      <DocsDemo name="date-field/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <ul>
        <li>Digits fill in a part and go on to the next one. A separator goes on as well, so <code>1/5/26</code> is enough.</li>
        <li>Left and right change the part, up and down its value, Page Up and Page Down by five.</li>
        <li>Backspace empties a part, and the whole after <MKbd keys="mod+a" />.</li>
        <li><MKbd keys="alt+down" /> opens the panel. Escape closes it.</li>
      </ul>
    </DocsSection>

    <DocsApi component="MDateField" />
  </DocsPage>
</template>
