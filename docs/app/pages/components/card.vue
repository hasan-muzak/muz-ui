<template>
  <DocsPage
    title="Card"
    description="A box for anything, from a number to a whole table."
    component="MCard"
    reference="https://m3.material.io/components/cards/overview"
  >
    <DocsPlayground
      component="MCard"
      :initial="{ title: 'Custom domain', description: 'Where your customers find you.' }"
      :slots="{ default: 'Point a CNAME record to edge.acme.dev.', actions: '<MButton icon=&quot;more_horiz&quot; variant=&quot;text&quot; aria-label=&quot;More&quot; />', footer: '<MButton>Add domain</MButton>' }"
      :hide="['as', 'href', 'to']"
    />

    <DocsDemo name="card/Basic" />

    <DocsSection title="Variants">
      <p>
        <code>variant</code> is what the box looks like. <code>bordered</code>, <code>elevation</code> and <code>radius</code> change it further.
      </p>
      <DocsDemo name="card/Variants" />
    </DocsSection>

    <DocsSection title="Layouts">
      <p>
        <code>layout</code> is where the header and footer are: in the box, on a tray around it, or without one. It goes with every <code>variant</code>.
      </p>
      <DocsDemo name="card/Layouts" />
    </DocsSection>

    <DocsSection title="Metrics">
      <p>
        <code>MMetric</code> is a card made for a number: see <NuxtLink to="/components/metric">Metric</NuxtLink>. <code>columns</code> of <code>MCardGroup</code> can say how many are beside each other from a width of the screen on.
      </p>
      <DocsDemo name="card/Metrics" />
    </DocsSection>

    <DocsSection title="A chart beside it">
      <p>
        <code>media-placement="end"</code> puts it beside the text, and <code>media-width</code> says how wide. In a narrow card it moves to a line of its own.
      </p>
      <DocsDemo name="card/Beside" />
      <DocsDemo name="card/Ranking" />
    </DocsSection>

    <DocsSection title="Sections">
      <p>
        An <code>MCardSection</code> goes from edge to edge, with a line to what is above it. Put everything in sections as soon as there is one.
      </p>
      <DocsDemo name="card/Sections" />
    </DocsSection>

    <DocsSection title="Lists and tables">
      <p>
        <code>flush</code> takes the space around the content away, and <code>divided</code> draws a line below the header.
      </p>
      <DocsDemo name="card/List" />
      <DocsDemo name="card/Table" />
    </DocsSection>

    <DocsSection title="Settings">
      <p>
        What is in <code>actions</code> is smaller by itself, and as tall as the title.
      </p>
      <DocsDemo name="card/Settings" />
    </DocsSection>

    <DocsSection title="Open and close">
      <p>
        With <code>collapsible</code> the header is a button. Use an <NuxtLink to="/components/accordion">accordion</NuxtLink> for several that belong together.
      </p>
      <DocsDemo name="card/Collapsible" />
    </DocsSection>

    <DocsSection title="Pressing">
      <p>
        With <code>pressable</code>, <code>href</code> or <code>to</code> all of it can be pressed, and the buttons inside go on working. <code>active</code> marks one of them.
      </p>
      <DocsDemo name="card/Pressable" />
    </DocsSection>

    <DocsSection title="Pictures">
      <DocsDemo name="card/Media" />
    </DocsSection>

    <DocsSection title="The one that stands out">
      <p>
        <code>framed</code> is for a single card on a page.
      </p>
      <DocsDemo name="card/Framed" />
    </DocsSection>

    <DocsSection title="In one box">
      <p>
        <code>joined</code> puts lines between the cards in place of space.
      </p>
      <DocsDemo name="card/Joined" />
    </DocsSection>

    <DocsSection title="Loading">
      <p>
        <code>loading</code> keeps what is there. For the first time, use a <NuxtLink to="/components/skeleton">skeleton</NuxtLink>.
      </p>
      <DocsDemo name="card/Loading" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="card/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>wrapper</code>, <code>cover</code>, <code>media</code>, <code>main</code>, <code>header</code>, <code>icon</code>, <code>text</code>, <code>title</code>, <code>info</code>, <code>description</code>, <code>actions</code>, <code>arrow</code>, <code>fold</code>, <code>inner</code>, <code>panel</code>, <code>body</code>, <code>footer</code>, the loading line's parts under <code>loader</code> (<code>loaderBar</code>) and the tooltip of <code>info</code> under <code>tooltip</code>. A section has <code>header</code>, <code>text</code>, <code>title</code>, <code>description</code>, <code>actions</code> and <code>body</code>.
      </p>
      <DocsDemo name="card/Styling" />
    </DocsSection>

    <DocsApi component="MCard" />
    <DocsApi component="MCardSection" secondary />
    <DocsApi component="MCardGroup" secondary />
  </DocsPage>
</template>
