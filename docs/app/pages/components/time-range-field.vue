<template>
  <DocsPage
    title="Time range field"
    description="From one time to another, also past midnight."
    component="MTimeRangeField"
  >
    <DocsPlayground
      component="MTimeRangeField"
      :initial="{ label: 'Opening hours', modelValue: ['09:00', '17:30'] }"
      :hide="['name', 'timeZone', 'today', 'messages']"
      :controls="{
        locale: { kind: 'select', options: ['en', 'en-GB', 'tr', 'de', 'ja', 'ar'] },
        step: { kind: 'select', options: [1, 5, 10, 15, 30] },
      }"
    />

    <DocsSection title="From and to">
      <p>
        The value is <code>['09:00', '17:30']</code>. With <code>overnight</code> the end can be on the next day. Below the clock is how long it is.
      </p>
      <DocsDemo name="time-range-field/Basic" />
    </DocsSection>

    <DocsSection title="On a dial">
      <p>
        There is one dial, and the buttons above it say which end it is about.
      </p>
      <DocsDemo name="time-range-field/Dial" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> takes the same parts as a time field, with <code>heading</code> above each clock. On a dial the buttons that choose the end take theirs under <code>end</code>, as <code>endLabel</code>.
      </p>
      <DocsDemo name="time-range-field/Styling" />
    </DocsSection>

    <DocsApi component="MTimeRangeField" />
  </DocsPage>
</template>
