<template>
  <DocsPage
    title="Combobox"
    description="A text field with suggestions. It takes what is not in the list, too."
    component="MCombobox"
  >
    <DocsPlayground
      component="MCombobox"
      :initial="{ label: 'Job title', options: ['Designer', 'Developer', 'Founder'], modelValue: 'Founder' }"
      :hide="['name']"
    />

    <DocsSection title="Basic">
      <p>
        The model is the text, while someone types. When the text is the label of an option, it is the value of that option.
      </p>
      <DocsDemo name="combobox/Basic" />
    </DocsSection>

    <DocsSection title="More than one">
      <p>
        Enter adds what was typed, and so does leaving the field.
      </p>
      <DocsDemo name="combobox/Multiple" />

      <DocsSection title="Separators" :level="3">
        <p>
          Characters that finish a value. Pasted text is cut at them. Without <code>options</code> there is no panel.
        </p>
        <DocsDemo name="combobox/Separators" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Clearable">
      <DocsDemo name="combobox/Clear" />
    </DocsSection>

    <DocsSection title="Everything else">
      <p>
        Searching, options from a server, thousands of them and your own rows work as in the <NuxtLink to="/components/autocomplete">autocomplete</NuxtLink>.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> takes the same parts as a select. The tags take theirs under <code>tag</code>, as <code>tagRemove</code> for their buttons.
      </p>
      <DocsDemo name="combobox/Styling" />
    </DocsSection>

    <DocsApi component="MCombobox" />
  </DocsPage>
</template>
