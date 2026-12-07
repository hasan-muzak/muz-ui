<template>
  <DocsPage
    title="Tabs"
    description="Switch between parts of a page that belong together."
    component="MTabs"
  >
    <DocsPlayground
      component="MTabs"
      :slots="{ default: `<MTab value=&quot;overview&quot; label=&quot;Overview&quot; icon=&quot;dashboard&quot; />\n<MTab value=&quot;usage&quot; label=&quot;Usage&quot; icon=&quot;monitoring&quot; badge=&quot;48%&quot; />\n<MTab value=&quot;settings&quot; label=&quot;Settings&quot; icon=&quot;settings&quot; />`, panels: `<MTabPanel value=&quot;overview&quot;>Everything is running.</MTabPanel>\n<MTabPanel value=&quot;usage&quot;>48% of your plan.</MTabPanel>\n<MTabPanel value=&quot;settings&quot;>Name, region and access.</MTabPanel>` }"
      :hide="['modelValue', 'nav']"
    />

    <DocsSection title="Basic">
      <p>
        A tab and its panel share a <code>value</code>. The first tab is selected, unless <code>v-model</code> or <code>model-value</code> says otherwise.
      </p>
      <DocsDemo name="tabs/Basic" />

      <DocsSection title="From data" :level="3">
        <p>
          <code>items</code> takes the props of each tab, and <code>content</code> or the <code>panel</code> slot fills the panels.
        </p>
        <DocsDemo name="tabs/Items" />
      </DocsSection>

      <DocsSection title="Controlled" :level="3">
        <p>
          Without panels, <code>v-model</code> alone tells you what to show.
        </p>
        <DocsDemo name="tabs/Controlled" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        <code>primary</code> is for the main parts of a page. <code>tonal</code> and <code>segmented</code> have no line below them, and fit in a toolbar or card.
      </p>
      <DocsDemo name="tabs/Variants" />

      <DocsSection title="Secondary" :level="3">
        <p>
          <code>secondary</code> is for tabs inside a part of the page, below the primary ones.
        </p>
        <DocsDemo name="tabs/Secondary" />
      </DocsSection>

      <DocsSection title="Plain" :level="3">
        <p>
          <code>plain</code> takes away the background under the pointer and the ripple. The text still changes colour, and the line still moves. Set it in the provider's <code>defaults</code> to have it everywhere.
        </p>
        <DocsDemo name="tabs/Plain" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Icons">
      <DocsDemo name="tabs/Icons" />

      <DocsSection title="Above the text" :level="3">
        <DocsDemo name="tabs/Stacked" />
      </DocsSection>

      <DocsSection title="Icons alone" :level="3">
        <p>
          Give each tab an <code>aria-label</code>.
        </p>
        <DocsDemo name="tabs/IconOnly" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Badges">
      <p>
        A count, or a word.
      </p>
      <DocsDemo name="tabs/Badges" />
    </DocsSection>

    <DocsSection title="Links">
      <p>
        With <code>nav</code> the tabs are links to pages. <code>to</code> goes through the router, which marks the current one. <code>href</code> makes a plain link, with <code>active</code> on the current one.
      </p>
      <DocsDemo name="tabs/Links" />
    </DocsSection>

    <DocsSection title="Scrolling">
      <p>
        Tabs that do not fit scroll. The selected one is always in sight.
      </p>
      <DocsDemo name="tabs/Scroll" />
    </DocsSection>

    <DocsSection title="Alignment">
      <p>
        <code>align</code> places the tabs, <code>stretch</code> shares the width between them.
      </p>
      <DocsDemo name="tabs/Align" />
    </DocsSection>

    <DocsSection title="Vertical">
      <DocsDemo name="tabs/Vertical" />
    </DocsSection>

    <DocsSection title="Actions">
      <p>
        The <code>actions</code> slot is at the end of the bar.
      </p>
      <DocsDemo name="tabs/Actions" />
    </DocsSection>

    <DocsSection title="Panels in the page">
      <p>
        A panel is rendered when its tab is first opened, and then keeps its state. <code>mount="active"</code> removes it again, and <code>mount="all"</code> renders all panels at once, also on the server.
      </p>
      <DocsDemo name="tabs/Mount" />
    </DocsSection>

    <DocsSection title="Manual selection">
      <p>
        Arrow keys select a tab as they reach it. With <code>manual</code> they only move, and Enter or Space selects. Use it when a panel is slow to load.
      </p>
      <DocsDemo name="tabs/Manual" />
    </DocsSection>

    <DocsSection title="Colour">
      <DocsDemo name="tabs/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="tabs/Sizes" />
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="tabs/States" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        Tabs on a line are square without it, and only round away from the line. In the Material theme, hover one to see it.
      </p>
      <DocsDemo name="tabs/Radius" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="tabs/Animation" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> goes to the root, <code>ui</code> to the parts of every tab. <code>MTab</code> has both too.
      </p>
      <DocsDemo name="tabs/Customization" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>tab</code>, <code>icon</code>, <code>iconSymbol</code>, <code>label</code>, <code>badge</code> and <code>indicator</code> are those of every tab, and the badge's own parts come under <code>badge</code>, such as <code>badgeLabel</code>. A tab's own <code>ui</code>, in <code>items</code> or on <code>MTab</code>, comes after and wins a conflict.
      </p>
      <DocsDemo name="tabs/Styling" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Give the tabs an <code>aria-label</code>. Tab goes to the selected tab and then to its panel. The arrow keys, Home and End move between tabs.
      </p>
      <p>
        With <code>nav</code> they are links in a <code>nav</code> element: Tab reaches each one, and the current one has <code>aria-current</code>.
      </p>
    </DocsSection>

    <DocsApi component="MTabs" />
    <DocsApi component="MTab" />
    <DocsApi component="MTabPanel" />
  </DocsPage>
</template>
