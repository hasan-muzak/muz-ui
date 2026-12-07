<template>
  <DocsPage
    title="Time field"
    description="A time that can be typed or chosen."
    component="MTimeField"
  >
    <DocsPlayground
      component="MTimeField"
      :initial="{ label: 'Time', modelValue: '14:30' }"
      :hide="['name', 'timeZone', 'today', 'messages']"
      :controls="{
        locale: { kind: 'select', options: ['en', 'en-GB', 'tr', 'de', 'ja', 'ar'] },
        step: { kind: 'select', options: [1, 5, 10, 15, 30] },
      }"
    />

    <DocsSection title="Type or choose">
      <p>
        The value is <code>14:30</code>, whatever the language shows. The panel has columns or a dial, as <code>MClock</code> does.
      </p>
      <DocsDemo name="time-field/Basic" />
    </DocsSection>

    <DocsSection title="Limits and formats">
      <p>
        <code>step</code> is how many minutes are between two that are offered. Others can be typed.
      </p>
      <DocsDemo name="time-field/Limits" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> takes the same parts as a date field. The clock takes its parts under <code>clock</code>, as <code>clockOption</code>.
      </p>
      <DocsDemo name="time-field/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <ul>
        <li>Digits fill in a part and go on to the next one. A separator goes on as well, so <code>9:30</code> is enough.</li>
        <li>Left and right change the part, up and down its value, Page Up and Page Down by five.</li>
        <li>Backspace empties a part, and the whole after <MKbd keys="mod+a" />.</li>
        <li><MKbd keys="alt+down" /> opens the panel. Escape closes it.</li>
      </ul>
    </DocsSection>

    <DocsApi component="MTimeField" />
  </DocsPage>
</template>
