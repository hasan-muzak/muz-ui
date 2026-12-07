<template>
  <DocsPage
    title="Accordion"
    description="A list of headings, each opening a section below it."
    component="MAccordion"
  >
    <DocsPlayground
      component="MAccordion"
      :slots="{ default: `<MAccordionItem value=&quot;1&quot; icon=&quot;tune&quot; title=&quot;General&quot; content=&quot;Name, time zone and language.&quot; />\n<MAccordionItem value=&quot;2&quot; icon=&quot;group&quot; title=&quot;Members&quot; content=&quot;Invite people and set their roles.&quot; />\n<MAccordionItem value=&quot;3&quot; icon=&quot;credit_card&quot; title=&quot;Billing&quot; content=&quot;Plan, payment method and invoices.&quot; />` }"
    />

    <p>
      Use an accordion when people need one or two of the sections. If most people need all of them, show them all. Material Design has no accordion component, so this one is built from its containers, dividers and state layers.
    </p>

    <DocsSection title="Basic">
      <p>
        One item is open at a time, and it can be closed again. No state is needed in your component.
      </p>
      <DocsDemo name="accordion/Basic" />
    </DocsSection>

    <DocsSection title="From data">
      <p>
        Pass <code>items</code> when the sections come from an array. The slots receive the <code>item</code>, including your own fields, its <code>index</code> and whether it is <code>open</code>.
      </p>
      <DocsDemo name="accordion/Items" />
    </DocsSection>

    <DocsSection title="Open items">
      <DocsSection title="Multiple" :level="3">
        <p>
          With <code>multiple</code> items open independently, and the model is an array.
        </p>
        <DocsDemo name="accordion/Multiple" />
      </DocsSection>

      <DocsSection title="Controlled" :level="3">
        <p>
          Bind <code>v-model</code> to the <code>value</code> of the open item. It is <code>undefined</code> when everything is closed.
        </p>
        <DocsDemo name="accordion/Controlled" />
      </DocsSection>

      <DocsSection title="Always one open" :level="3">
        <p>
          With <code>:collapsible="false"</code> the open item closes only when another one opens. Set the first open item yourself.
        </p>
        <DocsDemo name="accordion/AlwaysOpen" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        <code>text</code> has no container, only dividers, for use inside a card or a panel.
      </p>
      <DocsDemo name="accordion/Variants" />

      <DocsSection title="Separated" :level="3">
        <p>
          <code>separated</code> gives each item its own container.
        </p>
        <DocsDemo name="accordion/Separated" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Colour">
      <p>
        <code>color</code> tints the <code>tonal</code> container and the icons of open items.
      </p>
      <DocsDemo name="accordion/Colors" />
    </DocsSection>

    <DocsSection title="Header">
      <p>
        An item takes an <code>icon</code>, a <code>description</code> and a <code>trailing</code> slot. Put buttons in <code>actions</code>: it is next to the trigger rather than inside it, so a click there does not open the item. With buttons on only some items, <code>indicator-position="start"</code> keeps the indicators in one line.
      </p>
      <DocsDemo name="accordion/Header" />

      <DocsSection title="Indicator" :level="3">
        <p>
          <code>indicator</code> takes any Material Symbols name, or <code>false</code> for none. It turns over when open, unless <code>indicator-open</code> names a second icon.
        </p>
        <DocsDemo name="accordion/Indicator" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="accordion/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        <code>radius</code> picks a corner from the theme's shape scale, for the group or, with <code>separated</code>, for each item. <code>full</code> does not suit open panels.
      </p>
      <DocsDemo name="accordion/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        <code>elevation</code> is the depth of the shadow, from <code>0</code> to <code>5</code>, and <code>bordered</code> turns the line around it on or off. With <code>separated</code> they apply to each item.
      </p>
      <DocsDemo name="accordion/Elevation" />
    </DocsSection>

    <DocsSection title="Nesting">
      <DocsDemo name="accordion/Nested" />
    </DocsSection>

    <DocsSection title="Closed panels">
      <p>
        Closed panels stay in the page, hidden. Search engines read them, form input in them is kept, and in browsers that support it "find in page" opens the panel with the match. Use <code>unmount-on-hide</code>, on the accordion or on one item, when a panel is expensive to keep.
      </p>
      <DocsDemo name="accordion/Unmount" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        <code>disable-animation</code> works on the accordion and on single items, and includes the components in the panels.
      </p>
      <DocsDemo name="accordion/Animation" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>ui</code> on the accordion applies to every item. <code>ui</code> on an item is merged over it.
      </p>
      <DocsDemo name="accordion/Customization" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>trigger</code>, <code>icon</code>, <code>title</code>, <code>description</code>, <code>indicator</code>, <code>content</code> and <code>body</code> are those of every item, and <code>items</code> is around them. An item's own <code>ui</code>, in <code>items</code> or on <code>MAccordionItem</code>, comes after the accordion's and wins a conflict.
      </p>
      <DocsDemo name="accordion/Styling" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Every trigger is a button inside a heading, so screen reader users can jump between sections. Set <code>heading-level</code> to fit the page's outline; the default is 3.
      </p>
      <p>
        Enter and Space open or close an item. The up and down arrows, Home and End move between headings.
      </p>
      <p>
        Each panel is a region named by its heading. The open item of an accordion that always keeps one open is announced as unavailable, because it cannot be closed.
      </p>
    </DocsSection>

    <DocsApi component="MAccordion" />
    <DocsApi component="MAccordionItem" secondary />
  </DocsPage>
</template>
