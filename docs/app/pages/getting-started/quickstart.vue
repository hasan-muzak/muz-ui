<template>
  <DocsPage
    title="Quickstart"
    description="A first screen: a card with fields, a choice, a switch and buttons, and a message when it is saved."
  >
    <p>
      After <NuxtLink to="/getting-started/installation">installing</NuxtLink>, put this in a page. Every tag is auto-imported, and so is <code>useSnackbar</code>; the message shows in the <code>MSnackbarHost</code> of your root component.
    </p>
    <DocsDemo name="quickstart/Settings" />

    <DocsSection title="What is going on">
      <ul>
        <li><code>v-model</code> works on every field and choice, as on native inputs.</li>
        <li>Sizes, colours and variants are props: <code>size="sm"</code>, <code>color="tertiary"</code>, <code>variant="tonal"</code>. Each component page lists them, with a playground to try them.</li>
        <li>Layout around the components is plain Tailwind: <code>grid gap-4</code>, <code>max-w-md</code>.</li>
        <li>Colours come from the theme's roles, such as <code>bg-surface</code> or <code>text-on-surface-variant</code>, so light and dark both work. Never write a literal colour or a <code>dark:</code> variant.</li>
      </ul>
    </DocsSection>

    <DocsSection title="Next">
      <ul>
        <li><NuxtLink to="/guides/styling">Styling</NuxtLink>: change any part of a component with <code>class</code> and <code>ui</code>.</li>
        <li><NuxtLink to="/guides/defaults">Default props</NuxtLink>: make every button tonal, or every field small.</li>
        <li><NuxtLink to="/guides/forms">Forms</NuxtLink>: validation with Regle.</li>
        <li><NuxtLink to="/components/app-layout">App layout</NuxtLink>: a sidebar, an app bar and the page in one component.</li>
      </ul>
    </DocsSection>
  </DocsPage>
</template>
