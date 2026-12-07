<template>
  <DocsPage
    title="Number field"
    description="Amounts, prices and percentages, in the notation of the visitor's language."
    component="MNumberField"
  >
    <DocsPlayground
      component="MNumberField"
      :initial="{ label: 'Seats', modelValue: 5 }"
      :hide="['name']"
      :controls="{ locale: { kind: 'select', options: ['en', 'tr', 'de', 'fr', 'hi'] } }"
    />

    <DocsSection title="Basic">
      <p>
        The value is a number, or <code>null</code> when the field is empty. It follows while someone types; with <code>v-model.lazy</code> it waits until they leave the field or press Enter.
      </p>
      <DocsDemo name="number-field/Basic" />
    </DocsSection>

    <DocsSection title="Buttons">
      <p>
        The arrow keys always work: one step, or ten with Shift or Page Up and Page Down. Hold a button to go on. The mouse wheel never changes the number, so scrolling a page is safe.
      </p>
      <DocsDemo name="number-field/Controls" />
    </DocsSection>

    <DocsSection title="Limits">
      <p>
        A number that is too large or too small becomes the nearest one when the field is left. <code>step</code> is for the buttons and keys; any number can be typed.
      </p>
      <DocsDemo name="number-field/Limits" />

      <DocsSection title="Show an error instead" :level="3">
        <p>
          With <code>:clamp="false"</code> the number stays as it was typed.
        </p>
        <DocsDemo name="number-field/Keep" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Decimals">
      <p>
        As many as the currency or <code>step</code> has. <code>decimals</code> sets another number.
      </p>
      <DocsDemo name="number-field/Decimals" />
    </DocsSection>

    <DocsSection title="Formats">
      <p>
        <code>format</code> takes the options of <code>Intl.NumberFormat</code>. A currency, unit or percent sign is beside the number, so it is never in the way. A percentage is a fraction: 15% is <code>0.15</code>.
      </p>
      <DocsDemo name="number-field/Formats" />

      <DocsSection title="Languages" :level="3">
        <p>
          The separators are those of the provider's <code>locale</code>, or the app's: <code>createMuz({ locale: 'tr' })</code>, and in Nuxt <code>muz: { locale: 'tr' }</code> in <code>app.config.ts</code>. To change it while the app runs, set <code>useMuzConfig().locale</code>.
        </p>
        <p>
          Separators between thousands come while typing. Both a point and a comma start the decimals, because phones have only one of them. Pasted numbers can have either notation.
        </p>
        <DocsDemo name="number-field/Locales" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="number-field/States" />

      <DocsSection title="With Regle" :level="3">
        <DocsDemo name="number-field/Form" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="In a list">
      <p>
        Give it an <code>aria-label</code> that says what it counts.
      </p>
      <DocsDemo name="number-field/Cart" />
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        Those of the <NuxtLink to="/components/text-field">text field</NuxtLink>. So are the label, the icons and everything else.
      </p>
      <DocsDemo name="number-field/Variants" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="number-field/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="number-field/Radius" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the field's parts, and the buttons: <code>steps</code> around them, <code>step</code> for each and <code>stepIcon</code> for their icons.
      </p>
      <DocsDemo name="number-field/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> and <code>style</code> go to the root, other attributes and listeners to the native input.
      </p>
      <p>
        A template ref has <code>increment()</code>, <code>decrement()</code>, <code>focus()</code>, <code>select()</code> and <code>input</code>, the native element.
      </p>
      <DocsDemo name="number-field/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        It is a spin button for screen readers, which read the number with its currency or unit. The two buttons are not stops for Tab, because the arrow keys do the same.
      </p>
      <p>
        A form gets the plain number, <code>1234.5</code>, whatever the language.
      </p>
      <p>
        Phones show a number pad. iPhones have no minus on it, so with a negative <code>min</code> they show the whole keyboard.
      </p>
    </DocsSection>

    <DocsApi component="MNumberField" />
  </DocsPage>
</template>
