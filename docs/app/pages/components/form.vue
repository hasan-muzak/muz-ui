<template>
  <DocsPage
    title="Form"
    description="Validation with Regle, messages on the fields, and a submit button that waits."
    component="MForm"
  >
    <DocsPlayground
      component="MFormField"
      :initial="{ error: 'This field is required', required: true }"
      :slots="{ default: '<MTextField label=&quot;Name&quot; />' }"
      :hide="['field']"
    />

    <p>
      <code>MForm</code> sends the form: it validates with Regle's <code>r$</code>, puts focus on the first field that is not valid, and calls <code>@submit</code> with the values only when they are. While the promise <code>@submit</code> returns is running, its submit buttons show a spinner and a second press does nothing. <code>MFormField</code> gives one field of <code>r$</code> to the control inside: its message, <code>required</code> from its rules, and its invalid state. The controls need no validation props of their own.
    </p>
    <DocsDemo name="form/Basic" />

    <DocsSection title="When a message shows">
      <p>
        A field is touched when it is left, and from then on its message is there and goes as soon as it is right. Sending touches all of them. With <code>autoDirty: false</code> in <code>useRegle</code> nothing complains while someone is still typing the first letters; without it a field is touched as soon as it changes. A field is not touched while a panel it opened, such as a calendar, has focus.
      </p>
    </DocsSection>

    <DocsSection title="Every control">
      <p>
        A field takes any control: a select, a date, a group of radios or checkboxes, a single checkbox. A group shows the message once, under itself. <code>required</code> comes from an active <code>required</code> or <code>requiredIf</code> rule, which for a list means one or more. Regle's other rules let an empty value pass, so a list that needs a minimum also needs <code>required</code>.
      </p>
      <DocsDemo name="form/Controls" />
    </DocsSection>

    <DocsSection title="Messages from the server">
      <p>
        <code>error</code> on the field is a message of its own and wins over Regle's, such as what the server answered. Clear it when the value changes. Throwing in <code>@submit</code> ends the pending state as well.
      </p>
      <DocsDemo name="form/Server" />
    </DocsSection>

    <DocsSection title="Without Regle">
      <p>
        Without <code>regle</code> the browser validates, with the fields' own <code>required</code>, <code>minlength</code> and <code>pattern</code>, and shows its messages where ours go. <code>@submit</code> then receives the form's <code>FormData</code>. A reset button puts back the first values; with Regle it also forgets what was touched.
      </p>
      <DocsDemo name="form/Browser" />
    </DocsSection>

    <DocsSection title="Layout and disabled">
      <p>
        The fields are one under the other, 16px apart. A grid in <code>class</code> replaces that. <code>disabled</code> turns off every control and button in it.
      </p>
      <DocsDemo name="form/Layout" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        A form and a form field each have a <code>root</code>. The controls inside take their own <code>ui</code>.
      </p>
      <DocsDemo name="form/Styling" />
    </DocsSection>

    <DocsApi component="MForm" />
    <DocsApi component="MFormField" />
  </DocsPage>
</template>
