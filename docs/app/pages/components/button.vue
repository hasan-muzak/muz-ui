<template>
  <DocsPage
    title="Button"
    description="Buttons let people take an action or make a choice with one tap."
    component="MButton"
    reference="https://github.com/material-components/material-web/blob/main/docs/components/button.md"
  >
    <DocsPlayground
      component="MButton"
      :initial="{ icon: 'add' }"
      :slots="{ default: 'Button' }"
      :hide="['as', 'type']"
    />

    <DocsSection title="Variants">
      <p>
        Five levels of emphasis. Use one <code>filled</code> button for the main action of a view, <code>tonal</code> or <code>outlined</code> for secondary actions, and <code>text</code> for the least important ones, such as actions in dialogs and cards. <code>elevated</code> is a tonal button for surfaces that need separation, such as on top of an image.
      </p>
      <DocsDemo name="button/Variants" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        <code>color</code> selects one of seven accent families. Every variant derives its container, label and state colours from that family, so any combination keeps its contrast in both schemes.
      </p>
      <DocsDemo name="button/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>xs</code> is 28px tall, <code>sm</code> 36px, <code>md</code> 42px, <code>lg</code> 48px and <code>xl</code> 56px, the same heights as fields, so a button and a field sit side by side. Text is 14px from <code>sm</code> to <code>lg</code>, 12px at <code>xs</code> and 16px at <code>xl</code>.
      </p>
      <DocsDemo name="button/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        <code>radius</code> picks a corner from the theme's shape scale, so <code>md</code> is 12px in Material and 6px in Normal. Without it the theme decides: a pill in Material, <code>md</code> in Normal. The app-wide <code>sharp</code> shape still squares everything.
      </p>
      <DocsDemo name="button/Radius" />
    </DocsSection>

    <DocsSection title="Icons">
      <p>
        <code>icon</code> and <code>trailing-icon</code> take a Material Symbols name. The icon inherits the label colour and the app's icon settings.
      </p>
      <DocsDemo name="button/Icons" />

      <DocsSection title="Icon only" :level="3">
        <p>
          Without a label the button needs an accessible name: always set <code>aria-label</code>. A dedicated icon button component is planned.
        </p>
        <DocsDemo name="button/IconOnly" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Handling clicks">
      <p>
        Listeners and native attributes pass through to the root element.
      </p>
      <DocsDemo name="button/Clicks" />
    </DocsSection>

    <DocsSection title="Loading">
      <p>
        <code>loading</code> replaces the leading icon with a spinner, blocks interaction and sets <code>aria-busy</code>. The button keeps its width when it had an icon.
      </p>
      <DocsDemo name="button/Loading" />
    </DocsSection>

    <DocsSection title="Disabled">
      <p>
        A disabled link button loses its <code>href</code> and is removed from the tab order, because anchors have no native disabled state.
      </p>
      <DocsDemo name="button/Disabled" />
    </DocsSection>

    <DocsSection title="Links and routing">
      <p>
        <code>to</code> makes a link of the app: <code>NuxtLink</code> in Nuxt, <code>RouterLink</code> in a Vue app with vue-router, and an anchor without a router. An address outside the app works too. <code>href</code> is always a plain anchor, and <code>as</code> renders any other element or component. A disabled or loading link goes nowhere.
      </p>
      <DocsDemo name="button/Links" />
    </DocsSection>

    <DocsSection title="File upload">
      <p>
        Open the file picker with VueUse's <code>useFileDialog</code> instead of hiding an input inside the button.
      </p>
      <DocsDemo name="button/FileUpload" />
    </DocsSection>

    <DocsSection title="Full width">
      <DocsDemo name="button/Block" />
    </DocsSection>

    <DocsSection title="Slots">
      <p>
        <code>#leading</code> and <code>#trailing</code> replace the icons with any content.
      </p>
      <DocsDemo name="button/Slots" />
    </DocsSection>

    <DocsSection title="Feedback and shape">
      <p>
        Ripple mode and shape are app settings, shown here per button through a provider. <code>wave</code> grows from the pointer, <code>sweep</code> slides a faint bar in from the leading edge.
      </p>
      <DocsDemo name="button/Feedback" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        With <code>disable-animation</code> hover and press still change the button, without fades or ripples. The loading spinner becomes a still icon.
      </p>
      <DocsDemo name="button/Animation" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        Classes merge with conflict resolution: your class replaces the theme's class for the same property instead of fighting it.
      </p>
      <DocsDemo name="button/Customization" />

      <DocsSection title="Defaults and tokens" :level="3">
        <p>
          A provider can change default props and design tokens for everything inside it. The same options exist app-wide in the config.
        </p>
        <DocsDemo name="button/Defaults" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>label</code>, <code>icon</code> (both icons and the spinner), <code>leadingIcon</code> and <code>trailingIcon</code> on their own, and the parts inside it under their names: <code>ripple</code> and <code>rippleWave</code> for the state layer, <code>spinnerArc</code> and <code>spinnerTrack</code> for the busy mark.
      </p>
      <DocsDemo name="button/Styling" />
    </DocsSection>

    <DocsApi component="MButton" />
  </DocsPage>
</template>
