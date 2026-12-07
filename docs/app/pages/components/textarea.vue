<template>
  <DocsPage
    title="Textarea"
    description="More than one line of text. It grows with what is in it."
    component="MTextarea"
  >
    <DocsPlayground
      component="MTextarea"
      :initial="{ label: 'Message', placeholder: 'What happened?' }"
      :hide="['name']"
      :controls="{ rows: { kind: 'number', min: 1, max: 10 }, maxRows: { kind: 'number', min: 1, max: 20 } }"
    />

    <DocsSection title="Basic">
      <p>
        Labels, icons, errors and sizes are those of the <NuxtLink to="/components/text-field">text field</NuxtLink>.
      </p>
      <DocsDemo name="textarea/Basic" />
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="textarea/Variants" />
    </DocsSection>

    <DocsSection title="Height">
      <p>
        It starts with room for <code>rows</code> lines and grows with the text, up to <code>max-rows</code>. No script measures it, so it is right in the first paint.
      </p>
      <DocsDemo name="textarea/Grow" />

      <DocsSection title="Resize" :level="3">
        <p>
          <code>vertical</code> has a handle to pull. <code>none</code> scrolls.
        </p>
        <DocsDemo name="textarea/Resize" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Counter">
      <DocsDemo name="textarea/Counter" />
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="textarea/States" />
    </DocsSection>

    <DocsSection title="Message box">
      <p>
        One line, a button, and Enter to send.
      </p>
      <DocsDemo name="textarea/Message" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="textarea/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the field's parts, and its own: <code>area</code>, <code>mirror</code> and <code>input</code>. The mirror measures the text, so give it the same font as the input.
      </p>
      <DocsDemo name="textarea/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        Attributes and listeners go to the native textarea.
      </p>
      <DocsDemo name="textarea/Customization" />
    </DocsSection>

    <DocsApi component="MTextarea" />
  </DocsPage>
</template>
