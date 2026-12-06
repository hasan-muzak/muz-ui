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
      A floating action button is for the action a screen is for, such as writing a message in a mailbox, and a screen has at most one. It is placed by the page, most often in the corner at the bottom end with <code>class="fixed end-4 bottom-4"</code>. For other actions use <code>MButton</code>.
    </p>

    <DocsSection title="Sizes">
      <p>
        <code>sm</code> is 40px, <code>md</code> 56px and <code>lg</code> 96px, as in Material. An icon alone says nothing to a screen reader, so it needs <code>aria-label</code>.
      </p>
      <DocsDemo name="fab/Sizes" />
    </DocsSection>

    <DocsSection title="Extended">
      <p>
        <code>label</code>, or the default slot, puts text beside the icon. Without an icon the label is the whole button.
      </p>
      <DocsDemo name="fab/Extended" />

      <DocsSection title="Folding on scroll" :level="3">
        <p>
          <code>:extended="false"</code> folds the label away, so the FAB is its icon. The label stays its name for a screen reader. Here it folds while the list goes down and comes back when it goes up.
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

    <DocsSection title="Lowered">
      <p>
        On something that is raised already, such as a sheet, <code>lowered</code> takes away most of the shadow.
      </p>
      <DocsDemo name="fab/Lowered" />
    </DocsSection>

    <DocsSection title="Links">
      <p>
        <code>to</code> makes it a link of the app, as on <code>MButton</code>.
      </p>
      <DocsDemo name="fab/Link" />
    </DocsSection>

    <DocsApi component="MFab" />
  </DocsPage>
</template>
