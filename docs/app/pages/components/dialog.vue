<template>
  <DocsPage
    title="Dialog"
    description="Asks for a decision or a short task, on top of the page."
    component="MDialog"
  >
    <DocsPlayground
      component="MDialog"
      :initial="{ title: 'Delete this project?', description: 'Its files and history are removed for everyone.', icon: 'delete', color: 'error' }"
      :slots="{ trigger: '<MButton>Open</MButton>', actions: '<MButton>Cancel</MButton>\n<MButton variant=&quot;filled&quot; color=&quot;error&quot;>Delete</MButton>' }"
    />

    <p>
      A dialog stops everything else until it is answered. For a message that needs no answer, use an alert.
    </p>

    <DocsSection title="Basic">
      <p>
        Put the button that opens the dialog in <code>#trigger</code> and no state is needed. Slots receive a <code>close</code> function.
      </p>
      <DocsDemo name="dialog/Basic" />

      <DocsSection title="Controlled" :level="3">
        <p>
          Bind <code>v-model:open</code> to open it from anywhere. A dialog without <code>#actions</code> has a close button; <code>closable</code> changes that.
        </p>
        <DocsDemo name="dialog/Controlled" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Confirmation">
      <p>
        Name the action on the button rather than "OK". While the request runs, <code>:dismissible="false"</code> keeps the dialog from being closed.
      </p>
      <DocsDemo name="dialog/Confirm" />

      <DocsSection title="Waiting for the answer" :level="3">
        <p>
          VueUse's <code>useConfirmDialog</code> turns the dialog into a promise.
        </p>
        <DocsDemo name="dialog/Await" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Form">
      <p>
        The actions are outside the form, so connect the submit button with the native <code>form</code> attribute. Enter in a field then submits too. The first field is focused when the dialog opens; <code>autofocus</code> on another element moves that.
      </p>
      <DocsDemo name="dialog/Form" />
    </DocsSection>

    <DocsSection title="Preventing close">
      <p>
        Every request to close fires <code>@close</code>, with <code>event.detail.reason</code>: <code>escape</code>, <code>outside</code>, <code>button</code> or <code>action</code>. Call <code>preventDefault()</code> to stay open. Setting <code>open</code> yourself does not ask. Change the note here, then press Escape.
      </p>
      <DocsDemo name="dialog/PreventClose" />
    </DocsSection>

    <DocsSection title="Long content">
      <p>
        The default slot scrolls between the header and the actions. A line appears on the side where there is more.
      </p>
      <DocsDemo name="dialog/Scroll" />
    </DocsSection>

    <DocsSection title="Icon">
      <p>
        <code>icon</code> takes any Material Symbols name, and <code>color</code> sets its accent.
      </p>
      <DocsDemo name="dialog/Icons" />
    </DocsSection>

    <DocsSection title="Size and position">
      <DocsDemo name="dialog/Sizes" />

      <DocsSection title="Full screen" :level="3">
        <p>
          <code>fullscreen="mobile"</code> fills the screen below 640px only, which suits forms.
        </p>
        <DocsDemo name="dialog/Fullscreen" />
      </DocsSection>

      <DocsSection title="Top" :level="3">
        <p>
          A centred dialog moves when its height changes. With <code>position="top"</code> only the lower edge does.
        </p>
        <DocsDemo name="dialog/Position" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="dialog/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        <code>elevation</code> is the depth of the shadow, from <code>0</code> to <code>5</code>. <code>bordered</code> draws a thin line, or removes the theme's with <code>false</code>. Without them the theme decides. For a thicker or coloured ring, use <code>class</code>.
      </p>
      <DocsDemo name="dialog/Elevation" />
    </DocsSection>

    <DocsSection title="Inside a provider">
      <p>
        A dialog renders at the end of <code>&lt;body&gt;</code>, so nothing on the page can clip or cover it. It still has the theme, scheme, tokens and default props of the place it is written in.
      </p>
      <DocsDemo name="dialog/Provider" />
    </DocsSection>

    <DocsSection title="Animation">
      <p>
        <code>disable-animation</code> covers the dialog, the overlay behind it and the components inside. <code>@closed</code> still fires.
      </p>
      <DocsDemo name="dialog/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>overlay</code>, <code>root</code>, <code>header</code>, <code>icon</code>, <code>title</code>, <code>description</code>, <code>body</code>, <code>actions</code>, <code>close</code> and its <code>closeIcon</code>.
      </p>
      <DocsDemo name="dialog/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> and other attributes go to the panel. <code>ui</code> reaches the other parts. The overlay is white in light and black in dark, at 70% with an 8px blur; the tokens <code>overlay</code> and <code>overlay-blur</code> change it for the whole app.
      </p>
      <DocsDemo name="dialog/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Focus moves into the dialog, stays there, and returns to the element that had it. The rest of the page is hidden from screen readers and does not scroll.
      </p>
      <p>
        <code>title</code> names the dialog, so always set it. To hide it, use <code>:ui="{ header: 'sr-only' }"</code>.
      </p>
      <p>
        For a question that interrupts, such as confirming a deletion, add <code>role="alertdialog"</code>. Put the safe action first: it gets the focus.
      </p>
      <p>
        A dialog is not part of the server-rendered page, even when <code>open</code> is initially true. Do not put content in it that search engines must find.
      </p>
    </DocsSection>

    <DocsApi component="MDialog" />
  </DocsPage>
</template>
