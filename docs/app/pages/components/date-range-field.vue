<template>
  <DocsPage
    title="Date range field"
    description="A first and a last day, in one field or two."
    component="MDateRangeField"
  >
    <DocsPlayground
      component="MDateRangeField"
      :initial="{ label: 'Stay', modelValue: ['2026-12-17', '2026-12-21'] }"
      :hide="['name', 'timeZone', 'today', 'messages']"
      :controls="{
        locale: { kind: 'select', options: ['en', 'en-GB', 'tr', 'de', 'ja', 'ar'] },
        step: { kind: 'select', options: [1, 5, 10, 15, 30] },
        firstDay: { kind: 'select', options: [0, 1, 6] },
        months: { kind: 'select', options: [1, 2, 3] },
      }"
    />

    <DocsSection title="One field or two">
      <p>
        The value is <code>[first, last]</code>, or <code>null</code> until both are there. <code>split</code> makes a field of each end, and both have the same calendar. Everything that <code>MDateField</code> can, this can too.
      </p>
      <DocsDemo name="date-range-field/Basic" />
    </DocsSection>

    <DocsSection title="Shortcuts">
      <p>
        <code>shortcuts</code> choose a range with one press. Their <code>value</code> can be a function, which is called then.
      </p>
      <DocsDemo name="date-range-field/Shortcuts" />
    </DocsSection>

    <DocsSection title="With a time">
      <p>
        The panel then has a clock for each end beside the calendar.
      </p>
      <DocsDemo name="date-range-field/Time" />
    </DocsSection>

    <DocsSection title="Limits">
      <p>
        <code>min-days</code>, <code>max-days</code> and dates that no range can go over, unless there can be <code>gaps</code>.
      </p>
      <DocsDemo name="date-range-field/Limits" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> takes the same parts as a date field, with <code>dash</code> between the ends and <code>split</code> around two fields. The footer's summary is <code>confirmSummary</code>.
      </p>
      <DocsDemo name="date-range-field/Styling" />
    </DocsSection>

    <DocsApi component="MDateRangeField" />
  </DocsPage>
</template>
