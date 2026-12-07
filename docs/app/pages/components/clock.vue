<template>
  <DocsPage
    title="Clock"
    description="A time, from columns or on a dial."
    component="MClock"
  >
    <DocsPlayground
      component="MClock"
      :initial="{ modelValue: '15:30', bordered: true }"
      :hide="['name']"
      :controls="{
        step: { kind: 'select', options: [1, 5, 10, 15, 30] },
        locale: { kind: 'select', options: ['en', 'en-GB', 'tr', 'de', 'ja'] },
      }"
    />

    <DocsSection title="Variants">
      <p>
        The value is text, as <code>15:30</code>, whatever the language shows. <code>columns</code> are quick with a mouse, the <code>dial</code> with a finger: it can be pressed and turned, and goes on to the minutes by itself.
      </p>
      <DocsDemo name="clock/Basic" />
    </DocsSection>

    <DocsSection title="Twelve or 24 hours">
      <p>
        The language decides, or <code>hour12</code>.
      </p>
      <DocsDemo name="clock/Hours" />
    </DocsSection>

    <DocsSection title="Seconds">
      <DocsDemo name="clock/Seconds" />
    </DocsSection>

    <DocsSection title="Steps and limits">
      <p>
        <code>step</code> is how many minutes are between two that are offered. <code>disabledTimes</code> says of a time that it cannot be chosen.
      </p>
      <DocsDemo name="clock/Limits" />
    </DocsSection>

    <DocsSection title="Sizes and states">
      <DocsDemo name="clock/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: the <code>column</code>s of the list and their <code>option</code>s, the <code>display</code> and its <code>digits</code>, the <code>dial</code>, its <code>hand</code> and <code>number</code>s.
      </p>
      <DocsDemo name="clock/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <ul>
        <li>In columns, up and down choose, left and right go to the next column.</li>
        <li>On the dial, the arrow keys turn the hand, Page Up and Page Down by five. Enter goes on to the minutes.</li>
      </ul>
    </DocsSection>

    <DocsApi component="MClock" />
  </DocsPage>
</template>
