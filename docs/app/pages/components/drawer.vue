<template>
  <DocsPage
    title="Drawer"
    description="A panel that slides in from an edge of the screen."
    component="MDrawer"
  >
    <DocsPlayground
      component="MDrawer"
      :initial="{ title: 'Filters', description: 'Narrow down the list.' }"
      :slots="{ trigger: '<MButton>Open</MButton>', default: 'Status, owner and date go here.' }"
    />

    <p>
      Use a drawer for details and longer forms that belong to the page. For a short question, use a dialog. Material calls it a side sheet or a bottom sheet.
    </p>

    <DocsSection title="Basic">
      <p>
        It works like a dialog: the button goes in <code>#trigger</code>, and slots receive a <code>close</code> function.
      </p>
      <DocsDemo name="drawer/Basic" />

      <DocsSection title="Controlled" :level="3">
        <p>
          Bind <code>v-model:open</code> to open it from anywhere.
        </p>
        <DocsDemo name="drawer/Controlled" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Side">
      <DocsDemo name="drawer/Sides" />

      <DocsSection title="By screen width" :level="3">
        <p>
          <code>side</code> may change at any time, for example with VueUse's <code>useMediaQuery</code>.
        </p>
        <DocsDemo name="drawer/Responsive" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Size">
      <p>
        <code>size</code> is the width of a left or right drawer. A top or bottom drawer is as tall as its content, up to 85% of the screen.
      </p>
      <DocsDemo name="drawer/Sizes" />

      <DocsSection title="Inset" :level="3">
        <DocsDemo name="drawer/Inset" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Beside the page">
      <p>
        With <code>:modal="false"</code> the page stays in use: nothing covers it, and a press there does not close the drawer.
      </p>
      <DocsDemo name="drawer/NonModal" />
    </DocsSection>

    <DocsSection title="Nesting">
      <p>
        Drawers and dialogs can be opened from one another, to any depth. Escape and a press outside close the top one. A drawer moves back for each drawer on top of it. Closing one closes everything inside it, without asking each with <code>@close</code>.
      </p>
      <DocsDemo name="drawer/Nested" />
    </DocsSection>

    <DocsSection title="Preventing close">
      <p>
        Every request to close fires <code>@close</code>, with <code>event.detail.reason</code>: <code>escape</code>, <code>outside</code>, <code>swipe</code>, <code>button</code>, <code>action</code> or <code>trigger</code>. After <code>preventDefault()</code> a swiped drawer slides back. <code>:dismissible="false"</code> turns off Escape, swiping and a press outside.
      </p>
      <DocsDemo name="drawer/PreventClose" />
    </DocsSection>

    <DocsSection title="Long content and swiping">
      <p>
        The content scrolls between the header and the actions. A finger can drag the drawer from anywhere; when the content is scrolled, it scrolls back first. A mouse only drags the <code>handle</code>, so text stays selectable.
      </p>
      <p>
        Put <code>data-reka-swipe-ignore</code> on content with its own dragging, such as a map or a carousel.
      </p>
      <DocsDemo name="drawer/Scroll" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        <code>radius</code> sets the corners that are away from the edge of the screen, or all of them with <code>inset</code>.
      </p>
      <DocsDemo name="drawer/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        <code>elevation</code> is the depth of the shadow, from <code>0</code> to <code>5</code>. <code>bordered</code> turns the line around the drawer on or off; there is never one along the edge of the screen. For a thicker or coloured ring, use <code>class</code>.
      </p>
      <DocsDemo name="drawer/Elevation" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="drawer/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>overlay</code>, <code>root</code>, the <code>handle</code> to drag it by, <code>content</code>, <code>header</code>, <code>title</code>, <code>description</code>, <code>body</code>, <code>actions</code>, <code>close</code> and its <code>closeIcon</code>.
      </p>
      <DocsDemo name="drawer/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> and other attributes go to the panel. <code>ui</code> reaches the other parts.
      </p>
      <DocsDemo name="drawer/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Focus moves into the drawer and returns to what opened it. In a modal drawer it also stays inside, and the rest of the page is hidden from screen readers.
      </p>
      <p>
        <code>title</code> names the drawer, so always set it. To hide it, use <code>:ui="{ header: 'sr-only' }"</code>. Swiping is never the only way to close: keep a close button or an action.
      </p>
      <p>
        A drawer is not part of the server-rendered page.
      </p>
    </DocsSection>

    <DocsApi component="MDrawer" />
  </DocsPage>
</template>
