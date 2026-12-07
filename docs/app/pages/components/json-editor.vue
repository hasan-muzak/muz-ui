<template>
  <DocsPage
    title="JSON editor"
    description="Edit JSON as code: indenting, brackets, folding, errors where they are, and Format."
    component="MJsonEditor"
  >
    <p>
      It is <a href="https://codemirror.net" target="_blank" rel="noopener">CodeMirror 6</a> with what JSON needs, coloured by the theme. It is exported from <code>@badelellc/ui/editor</code>, so apps without one do not load it. The server sends the text as it is, and the editor takes its place in the browser at the same size.
    </p>

    <DocsPlayground
      component="MJsonEditor"
      :initial="{ label: 'Payload', modelValue: '{\n  &quot;id&quot;: 42,\n  &quot;tags&quot;: [&quot;new&quot;]\n}' }"
      :hide="['name']"
    />

    <DocsSection title="Basic">
      <p>
        <code>v-model</code> is the text, as it is typed: also while it does not parse, and with its own layout. Enter keeps the indent and puts the closing bracket on its own line, brackets and quotes close themselves, and the gutter folds objects and lists. Ctrl or Cmd+F searches, Ctrl or Cmd+Z undoes.
      </p>
      <p>
        Tab indents and Shift+Tab takes the indent back. To leave the editor with the keyboard, press Escape and then Tab.
      </p>
      <DocsDemo name="json-editor/Basic" />
    </DocsSection>

    <DocsSection title="Errors">
      <p>
        Text that does not parse is marked where it stops: a wavy line, a dot in the gutter with the message on hover, and the message with its line and column below. <code>@parse-error</code> reports it, and <code>undefined</code> once the text parses again.
      </p>
      <DocsDemo name="json-editor/Validation" />
    </DocsSection>

    <DocsSection title="Format and minify">
      <p>
        Format (or Shift+Alt+F) lays the text out with <code>indent</code>: 2 spaces, 4, or <code>'\t'</code>. Minify puts it on one line. Both are one step for Undo, and both are exposed as <code>format()</code> and <code>minify()</code>. <code>format-on-blur</code> formats when focus leaves. <code>@change</code> gives the parsed value after every change that parses.
      </p>
      <DocsDemo name="json-editor/Format" />
    </DocsSection>

    <DocsSection title="Read only and disabled">
      <p>
        <code>readonly</code> text can be selected, searched and copied. <code>disabled</code> takes no focus.
      </p>
      <DocsDemo name="json-editor/Readonly" />
    </DocsSection>

    <DocsSection title="Height">
      <p>
        Without <code>height</code> the editor grows with the text from <code>min-height</code> to <code>max-height</code>, then scrolls. <code>wrap</code> wraps long lines; <code>line-numbers</code>, <code>folding</code> and <code>toolbar</code> can be turned off.
      </p>
      <DocsDemo name="json-editor/Heights" />
    </DocsSection>

    <DocsSection title="In a form">
      <p>
        With <code>name</code>, a hidden input sends the text. In an <NuxtLink to="/components/form">MFormField</NuxtLink> it takes the field's error and state, and a form's Reset puts the first text back.
      </p>
      <DocsDemo name="json-editor/Form" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="json-editor/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the label, the frame, the toolbar and its buttons (<code>format…</code>, <code>minify…</code>, <code>copy…</code>), the cursor's place, the editor's element and the support row. The lines, gutter and search panel inside are drawn by CodeMirror and take their colours from the theme's tokens, so they follow the theme and the colour scheme; the syntax colours are the tokens <code>--mz-syntax-key</code>, <code>-string</code>, <code>-number</code> and <code>-keyword</code>.
      </p>
      <DocsDemo name="json-editor/Styling" />
    </DocsSection>

    <DocsApi component="MJsonEditor" />
  </DocsPage>
</template>
