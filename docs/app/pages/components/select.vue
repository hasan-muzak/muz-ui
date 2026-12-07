<template>
  <DocsPage
    title="Select"
    description="One or more out of a list. For lists that are long or not known yet, use an autocomplete."
    component="MSelect"
  >
    <DocsPlayground
      component="MSelect"
      :initial="{ label: 'Plan', options: ['Free', 'Pro', 'Team'], modelValue: 'Pro' }"
      :hide="['name']"
    />

    <DocsSection title="Basic">
      <p>
        <code>options</code> are strings, numbers, or objects with a <code>value</code> and a <code>label</code>. The model is the value, or <code>null</code> when nothing is selected.
      </p>
      <DocsDemo name="select/Basic" />
    </DocsSection>

    <DocsSection title="Options">
      <p>
        They can have an icon or a picture, a description and something at the end, and be in groups.
      </p>
      <DocsDemo name="select/Options" />
    </DocsSection>

    <DocsSection title="More than one">
      <p>
        With <code>multiple</code> the model is a list. The panel stays open. <code>tags</code> shows each with a button to remove it, and <code>select-all-label</code> adds a row for all of them.
      </p>
      <DocsDemo name="select/Multiple" />
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="select/States" />

      <DocsSection title="With Regle" :level="3">
        <DocsDemo name="select/Form" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        Those of the <NuxtLink to="/components/text-field">text field</NuxtLink>. So are the label, the icons and everything else.
      </p>
      <DocsDemo name="select/Variants" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="select/Sizes" />
    </DocsSection>

    <DocsSection title="In a toolbar">
      <p>
        <code>surface</code> and a <code>prefix</code> make a filter of it.
      </p>
      <DocsDemo name="select/Filters" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the field's parts, the panel's (<code>menu</code>, <code>list</code>, <code>group</code>, <code>divider</code>, <code>empty</code>) and each row's, as <code>option</code>, <code>optionTitle</code>, <code>optionCheck</code> and <code>box</code>. The tags take their parts under <code>tag</code> (<code>tagLabel</code>), the picture of the selected option under <code>avatar</code> and those in the rows under <code>optionAvatar</code>.
      </p>
      <DocsDemo name="select/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        The panel is as wide as the field, and wider when a short list needs it. Set another width with <code>:ui="{ menu: 'w-80' }"</code>.
      </p>
      <DocsDemo name="select/Slots" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Arrow keys, Enter and the space bar open it, and typing goes to an option. Home, End, Page Up and Page Down move further. Escape closes it, and Tab takes the option the keys went to.
      </p>
      <p>
        A native <code>&lt;select&gt;</code> that is not visible has the values, so forms, their reset and <code>required</code> work.
      </p>
    </DocsSection>

    <DocsApi component="MSelect" />
  </DocsPage>
</template>
