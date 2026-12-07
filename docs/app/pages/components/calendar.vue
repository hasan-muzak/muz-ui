<template>
  <DocsPage
    title="Calendar"
    description="Days, months or years to choose from: one, some, or from one to another."
    component="MCalendar"
  >
    <DocsPlayground
      component="MCalendar"
      :initial="{ modelValue: '2026-12-17', bordered: true }"
      :hide="['name', 'month']"
      :controls="{
        modelValue: { kind: 'choice', options: [{ label: 'None', value: null }, { label: 'One', value: '2026-12-17' }, { label: 'Range', value: ['2026-12-09', '2026-12-17'] }] },
        disabledDates: { kind: 'choice', options: [{ label: 'None', value: undefined }, { label: 'Two', value: ['2026-12-12', '2026-12-13'] }] },
        months: { kind: 'number', min: 1, max: 3, step: 1 },
        firstDay: { kind: 'select', options: [0, 1, 2, 3, 4, 5, 6] },
        locale: { kind: 'select', options: ['en', 'en-GB', 'tr', 'de', 'ja'] },
      }"
    />

    <DocsSection title="Dates are text">
      <p>
        A date is <code>2026-12-05</code>, as an API or a native date input writes it. It is not a <code>Date</code>: that is a moment, and a moment is another day in another time zone. Text can be compared with <code>&lt;</code>, is the same on the server, and goes into JSON as it is.
      </p>
      <DocsDemo name="calendar/Basic" />
      <p>
        For people there are <code>formatDate('2026-12-05', 'en')</code> and <code>formatDateRange</code>, and to calculate <code>todayDate</code>, <code>addToDate</code>, <code>startOfDate</code> and <code>endOfDate</code>.
      </p>
    </DocsSection>

    <DocsSection title="Range">
      <p>
        With <code>selection="range"</code> the value is the first and the last day, in this order, whichever was pressed first. It changes once both are chosen, so it is never half of a range.
      </p>
      <DocsDemo name="calendar/Range" />
      <DocsSection title="Shortcuts" :level="3">
        <p>
          Give a function where today is part of the value.
        </p>
        <DocsDemo name="calendar/Shortcuts" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Several days">
      <DocsDemo name="calendar/Multiple" />
    </DocsSection>

    <DocsSection title="Cancel and apply">
      <p>
        With <code>confirm</code> the value changes when someone presses Apply, and not with each day. How much is chosen is shown beside it, as it is with <code>summary</code> alone.
      </p>
      <p>
        The <code>summary</code> and <code>actions</code> slots replace the text or the buttons, and <code>footer</code> everything. They receive <code>value</code>, <code>count</code>, <code>text</code>, <code>changed</code>, <code>apply</code>, <code>cancel</code> and <code>clear</code>.
      </p>
      <DocsDemo name="calendar/Confirm" />
    </DocsSection>

    <DocsSection title="Limits">
      <p>
        <code>min</code> and <code>max</code> are the first and last day, <code>disabledDates</code> a list or a function. A range cannot go over them, unless <code>gaps</code> is set, and has at least <code>minDays</code> and at most <code>maxDays</code>.
      </p>
      <DocsDemo name="calendar/Limits" />
    </DocsSection>

    <DocsSection title="Months and years">
      <p>
        A press on the month or the year in the title shows a list of them. With <code>unit</code> they are what is chosen, such as for a report or an expiry date.
      </p>
      <DocsDemo name="calendar/Units" />
    </DocsSection>

    <DocsSection title="Weeks">
      <DocsDemo name="calendar/Weeks" />
    </DocsSection>

    <DocsSection title="Languages">
      <p>
        The names, the order of month and year, the digits and the first day of the week come from <code>locale</code>, which is the provider's when not set.
      </p>
      <DocsDemo name="calendar/Languages" />
    </DocsSection>

    <DocsSection title="Own days">
      <DocsDemo name="calendar/Day" />
    </DocsSection>

    <DocsSection title="Sizes and states">
      <DocsDemo name="calendar/Sizes" />
    </DocsSection>

    <DocsSection title="On the server">
      <p>
        The server does not know which day it is for the visitor. So today is marked once the page runs, and a calendar without a value or a <code>month</code> is empty until then. Set <code>month</code> or <code>today</code> when it has to be there at once.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, such as <code>weekday</code>, <code>day</code> and <code>title</code>, and the buttons inside under their names: <code>nav</code> are those to the months before and after, <code>shortcut</code> the shortcuts, and <code>confirm</code> the line of <code>confirm</code> with its <code>confirmSummary</code> and its buttons <code>confirmCancel</code> and <code>confirmApply</code>. The size of the days is <code>day</code>'s text.
      </p>
      <DocsDemo name="calendar/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <ul>
        <li>Arrow keys go to the next day and week, Home and End to the ends of the week.</li>
        <li>Page Up and Page Down go a month back and on, with Shift a year.</li>
        <li>Enter and Space choose. Escape forgets the first end of a range.</li>
      </ul>
    </DocsSection>

    <DocsApi component="MCalendar" />
  </DocsPage>
</template>
