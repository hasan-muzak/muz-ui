<template>
  <DocsPage
    title="OTP field"
    description="The code from a message or an app."
    component="MOtpField"
  >
    <DocsPlayground
      component="MOtpField"
      :initial="{ label: 'Code', description: 'We sent it to your phone.' }"
      :hide="['name']"
      :controls="{
        length: { kind: 'number', min: 3, max: 8, step: 1 },
        groupSize: { kind: 'number', min: 0, max: 4, step: 1 },
        characters: { kind: 'select', options: ['digits', 'letters', 'alphanumeric'] },
      }"
    />

    <DocsDemo name="otp-field/Basic" />

    <p>
      It is one native field with a box for each character. Pasting a code works, also with spaces or a dash in it, and a phone offers the one from a text message.
    </p>

    <DocsSection title="Checking the code">
      <p>
        <code>complete</code> is sent with the last character. While <code>loading</code> the code cannot be changed. <code>clear()</code> empties it and puts the cursor back in the first box.
      </p>
      <DocsDemo name="otp-field/Check" />
    </DocsSection>

    <DocsSection title="Groups">
      <p>
        <code>groupSize</code> puts a line between groups, and <code>joined</code> closes the gaps.
      </p>
      <DocsDemo name="otp-field/Groups" />
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="otp-field/Variants" />
    </DocsSection>

    <DocsSection title="Other characters">
      <p>
        <code>characters</code> is <code>digits</code>, <code>letters</code>, <code>alphanumeric</code> or a regular expression for one character. <code>masked</code> shows dots.
      </p>
      <DocsDemo name="otp-field/Characters" />
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="otp-field/States" />
    </DocsSection>

    <DocsSection title="Sizes and radius">
      <DocsDemo name="otp-field/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>cells</code>, <code>group</code>, <code>cell</code>, <code>caret</code>, <code>separator</code>, <code>placeholder</code> and the message below.
      </p>
      <DocsDemo name="otp-field/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <ul>
        <li>Arrow keys, Home and End choose a box. What is typed replaces the character in it.</li>
        <li>Backspace deletes it and goes back.</li>
      </ul>
    </DocsSection>

    <DocsApi component="MOtpField" />
  </DocsPage>
</template>
