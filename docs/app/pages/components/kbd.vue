<template>
  <DocsPage
    title="Kbd"
    description="Keys of the keyboard, alone or as a shortcut."
    component="MKbd"
  >
    <DocsPlayground component="MKbd" :initial="{ keys: 'mod+shift+k' }" />

    <DocsSection title="Basic">
      <p>
        <code>keys</code> has the names with a plus between them. It only shows a shortcut. To listen for one, use <code>onKeyStroke</code> or <code>useMagicKeys</code> of VueUse.
      </p>
      <DocsDemo name="kbd/Basic" />
    </DocsSection>

    <DocsSection title="Keys">
      <p>
        Keys with a sign of their own have an icon, and a screen reader hears their name. Short forms such as <code>cmd</code>, <code>esc</code> and <code>return</code> work too, and so do signs such as <code>⌘</code>. Anything else is shown as it is. The plus key is <code>plus</code>.
      </p>
      <DocsDemo name="kbd/Keys" />
    </DocsSection>

    <DocsSection title="Mac and others">
      <p>
        <code>mod</code> is the key most shortcuts use: Command on a Mac, Control elsewhere. <code>alt</code>, <code>ctrl</code> and <code>meta</code> follow the keyboard as well, while <code>command</code> and <code>option</code> are always those of a Mac.
      </p>
      <p>
        The server does not know the keyboard, so on the first page a Mac shows Ctrl until the page is ready. If your app reads the <code>User-Agent</code> header, set <code>platform</code> for all of them in the provider's <code>defaults</code>.
      </p>
      <DocsDemo name="kbd/Platform" />
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        <code>text</code> has only the signs, for a menu.
      </p>
      <DocsDemo name="kbd/Variants" />
      <p>
        With <code>joined</code> they share one key.
      </p>
      <DocsDemo name="kbd/Joined" />
    </DocsSection>

    <DocsSection title="In other components">
      <p>
        It takes the colour of the text around it, so it needs no settings on a button or in a tooltip.
      </p>
      <DocsDemo name="kbd/Context" />
      <DocsDemo name="kbd/InText" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="kbd/Sizes" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        A text colour changes all of it. <code>labels</code> has the names in another language, and the slot is for a key that is not in the list.
      </p>
      <DocsDemo name="kbd/Customization" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>key</code>, <code>icon</code>, <code>separator</code>, <code>text</code> (a symbol such as ⌘) and <code>name</code> (the key's name, shown when there is no symbol).
      </p>
      <DocsDemo name="kbd/Styling" />
    </DocsSection>

    <DocsApi component="MKbd" />
  </DocsPage>
</template>
