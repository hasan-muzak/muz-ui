<template>
  <DocsPage
    title="Text field"
    description="One line of text: names, addresses, passwords and searches."
    component="MTextField"
  >
    <DocsPlayground
      component="MTextField"
      :initial="{ label: 'Project name', placeholder: 'My project', description: 'You can change it later.' }"
      :hide="['name']"
      :controls="{ mask: { kind: 'text' } }"
    />

    <DocsSection title="Basic">
      <p>
        The value is always a string. An empty field is <code>''</code>.
      </p>
      <DocsDemo name="text-field/Basic" />
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        <code>text</code> has no box until you point at it. It is for <a href="#edit-in-place">editing in place</a>.
      </p>
      <DocsDemo name="text-field/Variants" />
    </DocsSection>

    <DocsSection title="Surface">
      <p>
        <code>surface</code> gives any variant a light, see-through background. It fits on a dialog or a card, whatever their colour. It is a little stronger under the pointer and lighter with focus.
      </p>
      <DocsDemo name="text-field/Surface" />

      <DocsSection title="A whole form" :level="3">
        <p>
          Set it once in a provider's <code>defaults</code>. With <code>variant="text"</code> there is no line until a field has focus.
        </p>
        <DocsDemo name="text-field/SurfaceForm" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Types">
      <p>
        The type decides the keyboard on a phone and what the browser checks. Set <code>autocomplete</code> too, so that the browser and password managers can fill it in.
      </p>
      <DocsDemo name="text-field/Types" />

      <DocsSection title="Password" :level="3">
        <p>
          The button shows the text. It is hidden again when the form is submitted.
        </p>
        <DocsDemo name="text-field/Password" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Label">
      <p>
        Material's labels are inside and move out of the way, Normal's are above. <code>label-placement</code> changes one field; set it in the provider's <code>defaults</code> to change them all.
      </p>
      <p>
        Without a label, set <code>aria-label</code>. A placeholder is not a name.
      </p>
      <DocsDemo name="text-field/LabelPlacement" />

      <DocsSection title="Description" :level="3">
        <p>
          A description takes no room when there is none. An error replaces it.
        </p>
        <DocsDemo name="text-field/Description" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Icons">
      <DocsDemo name="text-field/Icons" />

      <DocsSection title="Prefix and suffix" :level="3">
        <p>
          These are not part of the value. With a floating label they show when the label is out of the way.
        </p>
        <DocsDemo name="text-field/Affixes" />
      </DocsSection>

      <DocsSection title="Buttons" :level="3">
        <p>
          Put buttons in the <code>trailing</code> slot. They get a size that fits.
        </p>
        <DocsDemo name="text-field/Actions" />
      </DocsSection>

      <DocsSection title="Clearable" :level="3">
        <p>
          Escape is not used for this, because it closes the dialog a field may be in.
        </p>
        <DocsDemo name="text-field/Clearable" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Mask">
      <p>
        A pattern for what is filled in: <code>#</code> is a digit, <code>@</code> a letter and <code>*</code> either. Everything else is put in by itself, also when a text is pasted or comes from the model. Put <code>!</code> before one of these signs to use it as it is.
      </p>
      <p>
        What does not fit is dropped, so leave room for other ways to write the same thing. The phone number below may start with a 0, as many people paste it. A fixed country code goes in <code>prefix</code>.
      </p>
      <DocsDemo name="text-field/Mask" />

      <DocsSection title="Card number" :level="3">
        <p>
          A function chooses the pattern by what was filled in. With <code>unmasked</code>, the model gets the digits without the spaces. A submitted form always has the text as you see it.
        </p>
        <DocsDemo name="text-field/MaskCard" />
      </DocsSection>

      <DocsSection title="More than one length" :level="3">
        <p>
          Of a list, the shortest pattern that fits is used.
        </p>
        <DocsDemo name="text-field/MaskList" />
      </DocsSection>

      <DocsSection title="Complete or not" :level="3">
        <p>
          A mask says what can be typed, not whether it is finished or true. Check that with <code>pattern</code> or with Regle. <code>minlength</code> does not work here, because browsers ignore it for text that a script has changed.
        </p>
        <DocsDemo name="text-field/MaskValid" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Counter">
      <p>
        <code>maxlength</code> stops the typing. <code>counter</code> shows how far it is.
      </p>
      <DocsDemo name="text-field/Counter" />
    </DocsSection>

    <DocsSection title="States">
      <p>
        A read-only field can be copied and is part of a submitted form. A disabled one is neither.
      </p>
      <DocsDemo name="text-field/States" />
    </DocsSection>

    <DocsSection title="Validation">
      <p>
        <code>error</code> shows a message and marks the field as invalid.
      </p>
      <DocsDemo name="text-field/Invalid" />

      <DocsSection title="By the browser" :level="3">
        <p>
          <code>required</code>, <code>type</code>, <code>pattern</code> and <code>minlength</code> work without any code. The message is the browser's, in the visitor's language, and it goes where yours would. It leaves as soon as the text is right.
        </p>
        <DocsDemo name="text-field/Browser" />
      </DocsSection>

      <DocsSection title="With Regle" :level="3">
        <p>
          Regle is installed with the library. Put <code>novalidate</code> on the form, so that the browser does not check as well.
        </p>
        <DocsDemo name="text-field/Regle" />
      </DocsSection>

      <DocsSection title="On the server" :level="3">
        <p>
          <code>loading</code> shows that you are checking. Typing goes on meanwhile.
        </p>
        <DocsDemo name="text-field/Async" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Edit in place">
      <p>
        Looks like text until you point at it or tab to it. With <code>v-model.lazy</code> the model changes when you leave the field or press Enter.
      </p>
      <DocsDemo name="text-field/Inline" />

      <DocsSection title="Modifiers" :level="3">
        <p>
          <code>trim</code> and <code>lazy</code> work as on a native input.
        </p>
        <DocsDemo name="text-field/Modifiers" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        As tall as a button of the same size. With a floating label, <code>filled</code> and <code>underlined</code> are taller, because the label is above the text.
      </p>
      <DocsDemo name="text-field/Sizes" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        The colour of the line and the label while the field has focus.
      </p>
      <DocsDemo name="text-field/Colors" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="text-field/Radius" />
    </DocsSection>

    <DocsSection title="Log in">
      <p>
        Everything together.
      </p>
      <DocsDemo name="text-field/Form" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="text-field/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: the field's parts, such as <code>container</code>, <code>label</code>, <code>leadingIcon</code>, <code>input</code> and <code>buttonIcon</code>. <code>buttonIcon</code> is the icon of each button in it, such as the one that clears.
      </p>
      <DocsDemo name="text-field/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> and <code>style</code> go to the root, other attributes and listeners to the native input. <code>ui</code> reaches the other parts.
      </p>
      <p>
        A template ref has <code>focus()</code>, <code>select()</code> and <code>input</code>, the native element.
      </p>
      <DocsDemo name="text-field/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        It is a native input with a native label. It can be used before the page is hydrated, and what was typed by then is kept.
      </p>
      <p>
        The description and the error are read after the label. The counter is not: with <code>maxlength</code>, screen readers say it themselves.
      </p>
      <p>
        On iPhones and iPads the text is 16px in every size. Safari zooms the page in on smaller text.
      </p>
    </DocsSection>

    <DocsApi component="MTextField" />
  </DocsPage>
</template>
