<script setup lang="ts">
const files = [
  { name: 'main.ts', code: `import { createApp } from 'vue'\nimport App from './App.vue'\n\ncreateApp(App).mount('#app')` },
  { name: 'user.schema.ts', code: `export interface User {\n  id: string\n  name: string\n}` },
  { name: 'lib.rs', code: `fn main() {\n    println!("Hello");\n}` },
]
</script>

<template>
  <DocsPage
    title="Code group"
    description="Several files of code in one block, a tab for each, with the logo of its kind."
    component="MCodeGroup"
  >
    <p>
      Each file's grammar and logo come from its name: <code>main.ts</code> is TypeScript, <code>Cargo.toml</code> and <code>lib.rs</code> are Rust, <code>Dockerfile</code> is Docker. Like the code block it is exported from <code>@badelellc/ui/code</code> and highlights during render, on the server as well.
    </p>

    <DocsPlayground
      component="MCodeGroup"
      :initial="{ files, class: 'w-full' }"
      :hide="['files']"
    />

    <DocsSection title="Basic">
      <p>
        <code>files</code> takes a <code>name</code> and the <code>code</code> of each. A name may have a path; the tab shows it as it is given.
      </p>
      <DocsDemo name="code-group/Basic" />
    </DocsSection>

    <DocsSection title="Synced tabs">
      <p>
        Groups with the same <code>sync-key</code> show the same tab: picking <code>pnpm</code> in one picks it in all of them, and the browser remembers it. Tabs are matched by their text, <code>label</code> or else <code>name</code>. <code>icon</code> puts a Material Symbol in place of the logo.
      </p>
      <DocsDemo name="code-group/Sync" />
    </DocsSection>

    <DocsSection title="Selected file">
      <p>
        <code>v-model</code> is the <code>name</code> of the selected file. A <code>label</code> shortens the tab; the whole name is its tooltip.
      </p>
      <DocsDemo name="code-group/Controlled" />
    </DocsSection>

    <DocsSection title="Logos">
      <p>
        Some 80 kinds of file are known, drawn from <a href="https://github.com/material-extensions/vscode-material-icon-theme" target="_blank" rel="noopener">Material Icon Theme</a> (MIT). <code>fileLogo(name)</code> gives one, and <code>MFileIcon</code> shows it with <code>:logos="fileLogo"</code>, or for the whole app with <code>defaults: { MFileIcon: { logos: fileLogo } }</code>. A kind without a logo keeps the sheet.
      </p>
      <DocsDemo name="code-group/Logos" />
      <p>
        <code>logos</code> takes any function from a name to <code>{ body, width, height }</code>, the shape of an Iconify icon, so a whole Iconify set fits: <code>:logos="name => getIcon(`vscode-icons:file-type-${languageOf(name)}`)"</code>. <code>:logos="false"</code> shows no icons.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>header</code>, <code>list</code>, <code>tab</code>, <code>tabIcon</code>, <code>tabLogo</code>, <code>tabSymbol</code>, <code>tabLabel</code>, <code>body</code>, <code>copy</code>, and the copy button's own parts under <code>copy</code> (<code>copyButton</code>, <code>copyTooltip</code>, <code>copyButtonIcon</code>).
      </p>
      <DocsDemo name="code-group/Styling" />
    </DocsSection>

    <DocsApi component="MCodeGroup" />
  </DocsPage>
</template>
