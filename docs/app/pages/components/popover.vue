<template>
  <DocsPage
    title="Popover"
    description="A small panel next to the button that opens it."
    component="MPopover"
  >
    <DocsPlayground
      component="MPopover"
      :initial="{ title: 'Share this page', description: 'Anyone with the link can read it.' }"
      :slots="{ trigger: '<MButton>Share</MButton>', actions: '<MButton>Copy link</MButton>' }"
    />

    <p>
      Use a popover for a few controls or details that belong to one element, while the page stays in use. A tooltip is for words only, a dialog for something that has to be finished first.
    </p>

    <DocsSection title="Basic">
      <p>
        The button goes in <code>#trigger</code> and toggles the popover. Slots receive a <code>close</code> function.
      </p>
      <DocsDemo name="popover/Basic" />

      <DocsSection title="Controlled" :level="3">
        <p>
          Bind <code>v-model:open</code> to open or close it from elsewhere. <code>#trigger</code> receives <code>open</code>, for example to turn an arrow.
        </p>
        <DocsDemo name="popover/Controlled" />
        <p>
          To toggle it from a button, put that button in <code>#trigger</code>. With your own button and <code>v-model:open</code>, the second press can close and reopen the popover in Safari, which does not focus a button when it is clicked.
        </p>
      </DocsSection>

      <DocsSection title="Form" :level="3">
        <p>
          Opening focuses the first field.
        </p>
        <DocsDemo name="popover/Form" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Position">
      <p>
        <code>side</code> is a preference: the popover moves to the opposite side when there is no room, and shifts to stay on the screen.
      </p>
      <DocsDemo name="popover/Sides" />

      <DocsSection title="Alignment" :level="3">
        <DocsDemo name="popover/Align" />
      </DocsSection>

      <DocsSection title="Size" :level="3">
        <DocsDemo name="popover/Sizes" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Anchor">
      <p>
        <code>anchor</code> places the popover at another element or component. Without a <code>#trigger</code> it is required.
      </p>
      <DocsDemo name="popover/Anchor" />

      <DocsSection title="Text selection" :level="3">
        <p>
          Anything with <code>getBoundingClientRect</code> works, such as a <code>Range</code>. <code>@open-auto-focus.prevent</code> leaves focus, and so the selection, where it is.
        </p>
        <DocsDemo name="popover/Selection" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Nesting">
      <p>
        Popovers, dialogs and drawers can be opened from one another. Escape closes the top one. A press outside closes every open popover, but not the dialog they are in.
      </p>
      <DocsDemo name="popover/Nested" />
    </DocsSection>

    <DocsSection title="Modal">
      <DocsDemo name="popover/Modal" />
    </DocsSection>

    <DocsSection title="Preventing close">
      <p>
        Every request to close fires <code>@close</code>, with <code>event.detail.reason</code>: <code>escape</code>, <code>outside</code>, <code>trigger</code>, <code>button</code> or <code>action</code>. <code>:dismissible="false"</code> turns off Escape and a press outside.
      </p>
      <DocsDemo name="popover/PreventClose" />
    </DocsSection>

    <DocsSection title="Long content">
      <p>
        A popover is never taller than the room next to its trigger. The content scrolls between the title and the actions.
      </p>
      <DocsDemo name="popover/Scroll" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="popover/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <p>
        <code>elevation</code> is the depth of the shadow, from <code>0</code> to <code>5</code>, and <code>bordered</code> turns the line around it on or off.
      </p>
      <DocsDemo name="popover/Elevation" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="popover/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>root</code>, <code>header</code>, <code>icon</code>, <code>title</code>, <code>description</code>, <code>body</code>, <code>actions</code>, <code>close</code>, <code>closeIcon</code> and the <code>arrow</code>.
      </p>
      <DocsDemo name="popover/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <code>class</code> and other attributes go to the popover. <code>ui</code> reaches the other parts.
      </p>
      <DocsDemo name="popover/Customization" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        <code>title</code> names the popover for screen readers. Without one, the trigger's text does; without a trigger, set <code>aria-label</code>.
      </p>
      <p>
        Focus moves into the popover and returns to its button. Tab stays inside, and Escape closes it.
      </p>
      <p>
        A popover is not part of the server-rendered page.
      </p>
    </DocsSection>

    <DocsApi component="MPopover" />
  </DocsPage>
</template>
