<template>
  <DocsPage
    title="FAB"
    description="The one main action of a screen, floating over it."
    component="MFab"
  >
    <DocsPlayground
      component="MFab"
      :initial="{ icon: 'edit', label: 'Compose' }"
    />

    <p>
      A floating action button is for the action a screen is for, such as writing a message in a mailbox, and a screen has at most one. For other actions use <code>MButton</code>.
    </p>

    <DocsSection title="Sizes">
      <p>
        <code>sm</code> 40px, <code>md</code> 56px, <code>lg</code> 80px and <code>xl</code> 96px are Material's; <code>xs</code>, 32px, is for dense screens. An icon alone says nothing to a screen reader, so it needs <code>aria-label</code>.
      </p>
      <DocsDemo name="fab/Sizes" />
    </DocsSection>

    <DocsSection title="Extended">
      <p>
        <code>label</code>, or the default slot, puts text beside the icon. Without an icon the label is the whole button.
      </p>
      <DocsDemo name="fab/Extended" />

      <DocsSection title="On scroll" :level="3">
        <p>
          <code>scroll="fold"</code> folds the label away while the page goes down, and <code>scroll="hide"</code> shrinks the whole FAB away; both come back when it goes up or reaches the top. What scrolls is the nearest scrolling box around the FAB, such as the content of an <code>MAppLayout</code>, or the window; <code>scroll-target</code> names another. The label stays the FAB's name for a screen reader. To decide yourself, <code>:extended="false"</code> folds it and <code>:visible="false"</code> hides it.
        </p>
        <DocsDemo name="fab/Scroll" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Variants and colour">
      <p>
        <code>tonal</code> is the tone's container colour and the default. <code>filled</code> is the tone itself, for more weight, and <code>surface</code> a raised surface with the tone's icon. <code>color</code> picks the tone.
      </p>
      <DocsDemo name="fab/Variants" />
    </DocsSection>

    <DocsSection title="Elevation">
      <p>
        <code>elevation</code> takes a level of the theme's shadows, 3 by default; under the pointer it rises one level. On something that is raised already, such as a sheet, <code>lowered</code> is level 1, as Material calls it. In dark mode a shadow hardly shows, so the colour sets a FAB apart there.
      </p>
      <DocsDemo name="fab/Elevation" />
    </DocsSection>

    <DocsSection title="Position">
      <p>
        <code>position</code> floats it in a corner of the window, or at the middle of an edge, 16px in and clear of a phone's notch and home bar. It stays under dialogs and snackbars. With <code>absolute</code> it is placed in the nearest positioned box instead.
      </p>
      <DocsDemo name="fab/Position" />
    </DocsSection>

    <DocsSection title="Hiding and loading">
      <p>
        <code>:visible="false"</code> shrinks it away into its middle, and it cannot be reached by the keyboard then. <code>loading</code> puts a spinner in the place of the icon.
      </p>
      <DocsDemo name="fab/Visible" />
    </DocsSection>

    <DocsSection title="Menu">
      <p>
        <code>MFabMenu</code> opens a few related actions beside the FAB, as in Material 3 Expressive, and the FAB becomes their close button. Up to six read well. The arrow keys move between them, Escape and a press outside close them, and focus goes back to the FAB. They open away from the edge the FAB floats at. An action can be a link with <code>to</code> or <code>href</code>; <code>select</code> says which was chosen.
      </p>
      <DocsDemo name="fab/Menu" />
    </DocsSection>

    <DocsSection title="Links">
      <p>
        <code>to</code> makes it a link of the app, as on <code>MButton</code>.
      </p>
      <DocsDemo name="fab/Link" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>icon</code>, <code>label</code> with <code>labelClip</code> and <code>labelText</code> inside it, and the state layer and spinner as <code>ripple</code> and <code>spinner</code>. In <code>MFabMenu</code>, <code>trigger</code> is the FAB and <code>triggerLabelText</code> and the like its parts, <code>openIcon</code> and <code>closeIcon</code> its two icons, and <code>list</code>, <code>item</code>, <code>itemIcon</code>, <code>itemLabel</code> and <code>itemRipple</code> the actions.
      </p>
      <DocsDemo name="fab/Styling" />
    </DocsSection>

    <DocsApi component="MFab" />
    <DocsApi component="MFabMenu" />
  </DocsPage>
</template>
