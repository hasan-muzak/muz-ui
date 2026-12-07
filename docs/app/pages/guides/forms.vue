<template>
  <DocsPage
    title="Forms"
    description="Validation with Regle: rules per field, errors under the field once it has been left, and a submit that waits."
  >
    <p>
      <code>useRegle</code> is auto-imported. The rules come from <code>@regle/rules</code>; install it to import them.
    </p>
    <DocsCode file="forms/install.sh" />

    <DocsSection title="A form">
      <p>
        <NuxtLink to="/components/form">MForm</NuxtLink> takes Regle's <code>r$</code> and calls <code>@submit</code> with valid values only. While the promise it returns runs, its submit buttons show a spinner. <code>MFormField</code> puts one field's error, required mark and state on the control inside it.
      </p>
      <DocsDemo name="form/Basic" />
    </DocsSection>

    <DocsSection title="Fields">
      <p>
        These take their error and state from <code>MFormField</code>: text field, textarea, number field, select, autocomplete, combobox, date and date range fields, time and time range fields, OTP field, file field and file upload, checkbox and checkbox group, radio group, chip group, switch, slider and the JSON editor. Without Regle, pass <code>error</code> to <code>MFormField</code> yourself.
      </p>
    </DocsSection>
  </DocsPage>
</template>
