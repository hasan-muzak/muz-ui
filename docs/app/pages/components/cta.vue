<template>
  <DocsPage
    title="Call to action"
    description="The band that closes a landing page: a title, a line, buttons or a field, on a pattern of the look."
    component="MCta"
  >
    <DocsPlayground
      component="MCta"
      :initial="{
        title: 'Deploy your first service today',
        description: 'Start for free. Add a card when you need more.',
        actions: [{ label: 'Start building', href: '#' }, { label: 'Book a demo', href: '#' }],
        class: 'w-full',
      }"
      :hide="['actions', 'messages', 'onSubmit']"
    />

    <p>
      <code>actions</code> are buttons: the first is filled, the others quieter. Each is a link with <code>to</code> or <code>href</code>, or calls its <code>onClick</code>. <code>note</code> is a small line below them. The <code>actions</code> slot takes anything instead.
    </p>
    <DocsDemo name="cta/Centered" />

    <DocsSection title="Looks">
      <p>
        The same five looks as every landing block. Each has a pattern behind it: dots in <code>lined</code>, lines of a grid in <code>contrast</code>, a glow of the <code>color</code> in <code>soft</code>, none in the others. <code>pattern</code> chooses another, and the <code>pattern</code> slot takes a picture, a canvas or a shader instead.
      </p>
      <DocsDemo name="cta/Looks" />
    </DocsSection>

    <DocsSection title="Beside something">
      <p>
        <code>layout="split"</code> puts the text and buttons beside the <code>aside</code> slot: a picture, a code block, a panel with a figure.
      </p>
      <DocsDemo name="cta/Split" />
    </DocsSection>

    <DocsSection title="With a field">
      <p>
        <code>input</code> asks for an email instead of buttons, and <code>layout="inline"</code> puts it at the end of the title's row. The block calls <code>onSubmit</code> with what was typed and is busy until its promise is done; a text it returns is said instead of the thank you, and a throw shows the error. Both are read by screen readers. Try an address at <code>example.org</code>.
      </p>
      <DocsDemo name="cta/Inline" />
    </DocsSection>

    <DocsApi component="MCta" />
  </DocsPage>
</template>
