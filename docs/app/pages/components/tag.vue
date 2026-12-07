<template>
  <DocsPage
    title="Tag"
    description="A label on something: a category, an owner, a property."
    component="MTag"
  >
    <DocsPlayground component="MTag" :initial="{ name: 'env', label: 'production', removable: true }" />

    <p>
      A tag is text that belongs to a thing and can be taken off it. For a status or a count use a <NuxtLink to="/components/badge">badge</NuxtLink>, and for something to press or select a <NuxtLink to="/components/chip">chip</NuxtLink>.
    </p>

    <DocsSection title="Variants">
      <DocsDemo name="tag/Variants" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        Tags are grey unless the colour means something.
      </p>
      <DocsDemo name="tag/Colors" />

      <DocsSection title="Any colour" :level="3">
        <p>
          When people choose the colours of their own tags, pass them to <code>dot</code>. The text stays readable whatever they choose.
        </p>
        <DocsDemo name="tag/Dots" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Name and value">
      <p>
        <code>name</code> is what the label is a value of. Screen readers read "env: production".
      </p>
      <DocsDemo name="tag/Name" />
    </DocsSection>

    <DocsSection title="Icons and pictures">
      <p>
        <code>icon</code> takes any Material Symbols name and <code>avatar</code> the address of a picture. Use <code>#leading</code> for anything else.
      </p>
      <DocsDemo name="tag/Leading" />
    </DocsSection>

    <DocsSection title="Links and buttons">
      <p>
        <code>href</code> makes it a link, for example to everything with the same tag. <code>as</code> takes <code>button</code> or a component such as <code>NuxtLink</code>.
      </p>
      <DocsDemo name="tag/Links" />
    </DocsSection>

    <DocsSection title="Group">
      <p>
        <code>MTagGroup</code> is a list of <code>tags</code>: strings, or objects with a <code>label</code> and any of the props above. With <code>v-model:tags</code> and <code>removable</code>, a removed tag is taken out of the list.
      </p>
      <DocsDemo name="tag/Removable" />

      <DocsSection title="Waiting for the server" :level="3">
        <p>
          Without <code>v-model</code> the list changes only when you change it. <code>loading</code> puts a spinner in place of the cross.
        </p>
        <DocsDemo name="tag/Saving" />
      </DocsSection>

      <DocsSection title="Limit" :level="3">
        <p>
          <code>max</code> shows the first few. The others are in a popover, so a table row keeps its height.
        </p>
        <DocsDemo name="tag/Max" />
      </DocsSection>

      <DocsSection title="Slot" :level="3">
        <p>
          <code>#tag</code> replaces each tag and receives <code>tag</code>, <code>index</code> and <code>remove</code>.
        </p>
        <DocsDemo name="tag/Slot" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="tag/States" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="tag/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="tag/Radius" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        In a group, the other tags close the gap. <code>disable-animation</code> turns that off.
      </p>
      <DocsDemo name="tag/Animation" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> and <code>style</code> go to the root, other attributes and listeners to the link or button. <code>ui</code> reaches the other parts. A long label is cut off with an ellipsis.
      </p>
      <DocsDemo name="tag/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        The remove button is read with the text of its tag: "Remove Design". Delete and Backspace work as well, on the button and on a tag that is a link. Afterwards focus goes to the next tag.
      </p>
      <p>
        Give a group an <code>aria-label</code>. Translate <code>remove-label</code> and <code>more-label</code> once, through the provider's <code>defaults</code>.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>action</code>, <code>dot</code>, <code>icon</code>, <code>text</code>, <code>name</code>, <code>label</code>, and the parts inside it under their names: <code>avatar</code>, <code>removeIcon</code>, <code>ripple</code>. On <code>MTagGroup</code>, <code>tag</code> and <code>tagLabel</code> and the like reach every tag in it, <code>more</code> and <code>moreLabel</code> the one that counts the rest, <code>item</code> and <code>countItem</code> their places in the list, and <code>popover</code> and <code>hiddenList</code> the rest.
      </p>
      <DocsDemo name="tag/Styling" />
    </DocsSection>

    <DocsApi component="MTag" />
    <DocsApi component="MTagGroup" secondary />
  </DocsPage>
</template>
