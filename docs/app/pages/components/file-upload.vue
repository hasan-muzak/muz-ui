<script setup lang="ts">
import type { UploadFunction } from '@badelellc/ui'

/** Takes two seconds and sends nothing. */
const upload: UploadFunction = async (_file, { onProgress, signal }) => {
  for (let part = 1; part <= 20 && !signal.aborted; part++) {
    await new Promise(resolve => setTimeout(resolve, 100))
    onProgress(part / 20)
  }
}
</script>

<template>
  <DocsPage
    title="File upload"
    description="Choose files or drop them, and send them."
    component="MFileUpload"
  >
    <DocsPlayground
      component="MFileUpload"
      :initial="{ label: 'Documents', multiple: true, modelValue: [], upload }"
      :hide="['name', 'modelValue', 'upload']"
      :controls="{
        accept: { kind: 'choice', options: [{ label: 'Everything', value: undefined }, { label: 'Images', value: 'image/*' }, { label: 'PDF', value: '.pdf' }] },
        maxSize: { kind: 'choice', options: [{ label: 'Any', value: undefined }, { label: '1 MB', value: 1_000_000 }, { label: '10 MB', value: 10_000_000 }] },
      }"
    />

    <DocsDemo name="file-upload/Basic" />

    <p>
      <code>v-model</code> is a <code>File</code> or <code>null</code>, and a list with <code>multiple</code>. The box is a native file input, so it works with the keyboard. Files can also be pasted while it has focus.
    </p>
    <p>
      <code>accept</code>, <code>maxSize</code> and <code>maxFiles</code> apply to dropped files as well. What does not fit is left out with a message, and sent as <code>reject</code>. Check the files on your server too: anyone can go around the page.
    </p>

    <DocsSection title="Variants">
      <DocsDemo name="file-upload/Variants" />
    </DocsSection>

    <DocsSection title="Sending files">
      <p>
        With <code>upload</code> each file is sent as soon as it is chosen, three at a time. It is a function of yours that receives the file, a <code>signal</code> for when the file is removed, and <code>onProgress</code>. What it returns takes the place of the file in <code>v-model</code>, so in the end you have what the server knows.
      </p>
      <p>
        Files that are on the server already are objects with a <code>name</code>, and a <code>size</code> and <code>url</code> if you have them. In the demo every second file fails.
      </p>
      <DocsDemo name="file-upload/Upload" />
      <p>
        <code>progress="circle"</code> puts it around the button that stops the file.
      </p>
      <DocsDemo name="file-upload/Circle" />
      <p>
        <code>fetch</code> cannot tell how much has been sent. Use <code>XMLHttpRequest</code> or your storage provider's client for that, or leave <code>onProgress</code> out: the bar then only moves.
      </p>
    </DocsSection>

    <DocsSection title="A picture">
      <p>
        The default slot replaces the box with anything. It receives the <code>preview</code> of a picture, and how far it has been sent.
      </p>
      <DocsDemo name="file-upload/Picture" />
    </DocsSection>

    <DocsSection title="In a form">
      <p>
        With a <code>name</code> the files are part of the form, also those that were dropped. <code>required</code> and reset work as for any field.
      </p>
      <DocsDemo name="file-upload/Form" />
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="file-upload/States" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="file-upload/Sizes" />
    </DocsSection>

    <DocsSection title="File icon">
      <p>
        <code>MFileIcon</code> is the icon in the list. Use it wherever files are shown. The colour says what kind of file it is.
      </p>
      <DocsDemo name="file-upload/Icons" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, and the components inside under their names: <code>button</code> is the Browse button, <code>fileIcon</code> the icon of a file, <code>progress</code> and <code>circle</code> its progress, <code>retry</code> and <code>removeButton</code> its buttons. <code>MFileIcon</code> has its own: <code>paper</code> and <code>format</code>.
      </p>
      <DocsDemo name="file-upload/Styling" />
    </DocsSection>

    <DocsApi component="MFileUpload" />
    <DocsApi component="MFileIcon" />
  </DocsPage>
</template>
