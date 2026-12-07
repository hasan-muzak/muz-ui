<template>
  <DocsPage
    title="Alert"
    description="Tells people about a status, a problem or a result, in the place it concerns."
    component="MAlert"
  >
    <DocsPlayground
      component="MAlert"
      :initial="{ title: 'Payment failed', description: 'The card ending in 4242 was declined.', color: 'error', closable: true }"
      :slots="{ actions: '<MButton>Update card</MButton>' }"
    />

    <p>
      An alert stays until it is resolved or dismissed. For short confirmations that disappear by themselves, a snackbar is planned. Material Design has no alert component, so this one is built from Material's containers, type scale and state layers.
    </p>

    <DocsSection title="Variants">
      <p>
        Five levels of emphasis, with the same names as Button. Keep <code>filled</code> for one message per view.
      </p>
      <DocsDemo name="alert/Variants" />
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        <code>color</code> sets the accent, the default icon and how the alert is announced. The icon differs per status, so the meaning does not depend on colour alone.
      </p>
      <DocsDemo name="alert/Colors" />
    </DocsSection>

    <DocsSection title="Content">
      <p>
        Use <code>title</code>, <code>description</code> or both. The default slot replaces the description and styles links, lists and paragraphs.
      </p>
      <DocsDemo name="alert/Content" />
    </DocsSection>

    <DocsSection title="Closing">
      <p>
        <code>closable</code> adds a close button. The alert collapses and is removed; no state is needed in your component.
      </p>
      <DocsDemo name="alert/Closable" />

      <DocsSection title="Controlled" :level="3">
        <p>
          Bind <code>v-model:open</code> to show or hide it yourself. <code>@close</code> fires on request, <code>@closed</code> once the animation has ended.
        </p>
        <DocsDemo name="alert/Controlled" />
      </DocsSection>

      <DocsSection title="Preventing or delaying" :level="3">
        <p>
          Call <code>preventDefault()</code> on the <code>close</code> event to keep the alert, for example until a request finishes. The <code>actions</code> and <code>close</code> slots receive a <code>close</code> function that goes through the same event.
        </p>
        <DocsDemo name="alert/PreventClose" />
      </DocsSection>

      <DocsSection title="Remembering a dismissal" :level="3">
        <p>
          <code>open</code> is a plain boolean, so VueUse's <code>useLocalStorage</code> can hold it.
        </p>
        <DocsDemo name="alert/Remember" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Actions">
      <p>
        Buttons in <code>#actions</code> take a size, colour and variant that fit the alert. Props you set on a button win. Inside a filled alert the accent is inverted, so every button variant stays readable.
      </p>
      <DocsDemo name="alert/Actions" />

      <DocsSection title="Inline" :level="3">
        <p>
          <code>layout="inline"</code> puts actions at the end of the row. They wrap under the text when there is no room, based on the alert's own width.
        </p>
        <DocsDemo name="alert/Inline" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Icon">
      <p>
        <code>icon</code> takes any Material Symbols name, or <code>false</code> for none. The slot accepts anything else.
      </p>
      <DocsDemo name="alert/Icons" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="alert/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        <code>radius</code> picks a corner from the theme's shape scale. Use <code>full</code> only for one-line alerts.
      </p>
      <DocsDemo name="alert/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        <code>elevation</code> is the depth of the shadow, from <code>0</code> to <code>5</code>. <code>bordered</code> draws a line in the alert's colour, or removes the theme's with <code>false</code>. Both work with every variant.
      </p>
      <DocsDemo name="alert/Elevation" />
    </DocsSection>

    <DocsSection title="Banner">
      <p>
        <code>banner</code> squares the corners and keeps only the bottom border, for a strip across the top of a page or panel.
      </p>
      <DocsDemo name="alert/Banner" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        <code>disable-animation</code> makes closing, hover and press instant, also for the buttons inside. <code>@closed</code> still fires. To change it for a whole area or app, use the provider or the config.
      </p>
      <DocsDemo name="alert/Animation" />
    </DocsSection>

    <DocsSection title="Customisation">
      <DocsDemo name="alert/Customization" />

      <DocsSection title="Default props" :level="3">
        <p>
          Set defaults once, such as a translated close label.
        </p>
        <DocsDemo name="alert/Defaults" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>icon</code>, <code>title</code>, <code>description</code>, <code>actions</code>, the <code>close</code> button and its <code>closeIcon</code>.
      </p>
      <DocsDemo name="alert/Styling" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        An <code>error</code> has the role <code>alert</code> and interrupts a screen reader; other colours have the role <code>status</code> and wait. Set <code>live="off"</code> for alerts that are simply part of the page, which gives them the role <code>note</code>.
      </p>
      <p>
        Screen readers do not reliably announce a <code>status</code> that is added to the page together with its text. If a message must be heard when it appears, use <code>live="assertive"</code>.
      </p>
      <p>
        After closing with the keyboard, focus is no longer on an element. When the alert was part of a task, move focus to the next logical place in <code>@closed</code>.
      </p>
    </DocsSection>

    <DocsApi component="MAlert" />
  </DocsPage>
</template>
