<template>
  <DocsPage
    title="File field"
    description="Files in a field as high as the others."
    component="MFileField"
  >
    <DocsPlayground
      component="MFileField"
      :initial="{ label: 'Document', modelValue: { name: 'Contract.pdf', size: 184320 } }"
      :hide="['name', 'modelValue', 'upload']"
      :controls="{
        accept: { kind: 'choice', options: [{ label: 'Everything', value: undefined }, { label: 'Images', value: 'image/*' }, { label: 'PDF', value: '.pdf' }] },
        maxSize: { kind: 'choice', options: [{ label: 'Any', value: undefined }, { label: '1 MB', value: 1_048_576 }, { label: '10 MB', value: 10_485_760 }] },
      }"
    />

    <DocsSection title="One file or more">
      <p>
        For a file among other fields. Where files are what the page is about, <NuxtLink to="/components/file-upload">
          MFileUpload
        </NuxtLink> has more room for them. Both take the same files and the same <code>upload</code>.
      </p>
      <p>
        A press anywhere opens the window to choose, and files can be dropped on the field or pasted into it. <code>v-model</code> is a <code>File</code> or <code>null</code>, and a list with <code>multiple</code>. A long name is cut before its end, which says what kind of file it is.
      </p>
      <DocsDemo name="file-field/Basic" />
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="file-field/Variants" />
    </DocsSection>

    <DocsSection title="Tags and text">
      <p>
        With <code>multiple</code> each file is a tag. <code>maxTags</code> keeps the field low, and <code>counter</code> says how many there are and how large they are together. The <code>selection</code> slot replaces all of it.
      </p>
      <DocsDemo name="file-field/Multiple" />
    </DocsSection>

    <DocsSection title="Limits">
      <p>
        <code>accept</code>, <code>maxSize</code> and <code>maxFiles</code> apply to dropped files as well. What does not fit is left out with a message, and sent as <code>reject</code>.
      </p>
      <DocsDemo name="file-field/Limits" />
    </DocsSection>

    <DocsSection title="Sending files">
      <p>
        With <code>upload</code> each file is sent as soon as it is chosen, as in <code>MFileUpload</code>. In the demo every second file fails, and can be sent again.
      </p>
      <DocsDemo name="file-field/Upload" />
    </DocsSection>

    <DocsSection title="Forms">
      <DocsDemo name="file-field/Form" />
    </DocsSection>

    <DocsSection title="Sizes and states">
      <DocsDemo name="file-field/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the field's parts and its own, such as <code>names</code>, <code>preview</code> and <code>fileSize</code>. The tags take theirs under <code>tag</code> (<code>tagLabel</code>), the circle while files are sent under <code>progress</code>, and the button of <code>browseLabel</code> under <code>browse</code> (<code>browseLabel</code>).
      </p>
      <DocsDemo name="file-field/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <ul>
        <li>Space or Enter opens the window to choose files.</li>
        <li>Backspace or Delete takes the last one out.</li>
      </ul>
    </DocsSection>

    <DocsApi component="MFileField" />
  </DocsPage>
</template>
