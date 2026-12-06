<template>
  <DocsPage
    title="Avatar"
    description="Someone or something as a picture, their initials or an icon."
    component="MAvatar"
  >
    <DocsPlayground component="MAvatar" :initial="{ name: 'Ada Lovelace' }" />

    <p>
      It shows the first it has: the picture in <code>src</code>, the initials of <code>name</code>, or <code>icon</code>.
    </p>
    <DocsDemo name="avatar/Basic" />

    <DocsSection title="When the picture is missing">
      <p>
        A picture that cannot be loaded makes way for the initials, and without a name for the icon. Set <code>initials</code> to choose the letters yourself.
      </p>
      <DocsDemo name="avatar/Fallback" />
    </DocsSection>

    <DocsSection title="Names">
      <p>
        Give it a <code>name</code> also when there is a picture, because screen readers read it. When the name is next to the avatar, add <code>alt=""</code> so that it is read once.
      </p>
      <p>
        <code>color="auto"</code> gives every name its own colour, always the same one. To have it everywhere, set <code>defaults: { MAvatar: { color: 'auto' } }</code>.
      </p>
      <DocsDemo name="avatar/Colors" />
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="avatar/Variants" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> also takes a number of pixels. Below 22px there is room for one letter only.
      </p>
      <DocsDemo name="avatar/Sizes" />
      <p>
        Letters and icons grow with the avatar. <code>fontSize</code> sets their size yourself, also for a whole group.
      </p>
      <DocsDemo name="avatar/FontSize" />
    </DocsSection>

    <DocsSection title="Radius">
      <p>
        People are usually circles. Corners suit teams, projects and companies.
      </p>
      <DocsDemo name="avatar/Radius" />
    </DocsSection>

    <DocsSection title="Status and badge">
      <p>
        <code>status</code> puts a dot at the corner. Say what it means in <code>status-label</code>. <code>#badge</code> takes an icon or a small avatar instead. Both sit in a hole, so they fit on every background.
      </p>
      <DocsDemo name="avatar/Status" />
    </DocsSection>

    <DocsSection title="Pressable">
      <p>
        <code>as="button"</code> makes it a button, for an account menu for example. <code>to</code> and <code>href</code> make it a link.
      </p>
      <DocsDemo name="avatar/Pressable" />
    </DocsSection>

    <DocsSection title="Group">
      <p>
        <code>MAvatarGroup</code> takes people as <code>avatars</code>. With <code>max</code> the rest are in a popover behind the number. <code>total</code> is for when you have not loaded all of them.
      </p>
      <DocsDemo name="avatar/Group" />
    </DocsSection>

    <DocsSection title="Overlap">
      <DocsDemo name="avatar/Overlap" />
    </DocsSection>

    <DocsSection title="Group slots">
      <p>
        <code>#avatar</code> replaces each avatar, here to add a tooltip. Or leave out <code>avatars</code> and put your own in the group; it still decides their size, colour and shape.
      </p>
      <DocsDemo name="avatar/GroupSlots" />
    </DocsSection>

    <DocsSection title="In other components">
      <p>
        Tags, chips, list and menu items and the options of a select have an <code>avatar</code>. It takes the address of a picture, or an object with these props. The initials come from their text.
      </p>
      <DocsDemo name="avatar/Inside" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>box</code>, <code>image</code>, <code>initials</code>, <code>icon</code>, <code>badge</code>. A group passes parts to its avatars under <code>avatar</code> (<code>avatarBox</code>), to the <code>+3</code> under <code>more</code>, and to its popover under <code>popover</code>.
      </p>
      <DocsDemo name="avatar/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        Letters and icons follow the size, also one from a class. The default slot takes an image component such as <code>NuxtImg</code>, or a few characters.
      </p>
      <DocsDemo name="avatar/Customization" />
    </DocsSection>

    <DocsApi component="MAvatar" />
    <DocsApi component="MAvatarGroup" />
  </DocsPage>
</template>
