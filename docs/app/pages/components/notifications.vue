<script setup lang="ts">
const items = [
  {
    id: 1,
    category: 'Billing',
    time: 'Just now',
    icon: 'receipt_long',
    title: 'Invoice paid',
    description: 'The invoice for November was paid.',
    unread: true,
  },
  {
    id: 2,
    category: 'Team',
    time: 'Yesterday',
    icon: 'group',
    title: 'Ada joined the team',
    description: 'Say hello in the general channel.',
  },
]
</script>

<template>
  <DocsPage
    title="Notifications"
    description="What happened while you were away: a bell with a count, a list, and one opened with a way back."
    component="MNotifications"
  >
    <DocsPlayground
      component="MNotifications"
      :initial="{ items, inline: true }"
      :hide="['items', 'open', 'tab', 'opened', 'now']"
    />

    <p>
      A bell with the number of unread ones opens the box. The list is newest first: an icon or a picture in a circle, where it comes from and when, the title and a line or two. One that is not read has a dot and a stronger title. A notification opens in the box with its whole text and its buttons, and a button back to where it was in the list. Opening one reads it, and <code>@read</code> says which, so the app can keep it.
    </p>
    <DocsDemo name="notifications/Basic" />

    <DocsSection title="On the page">
      <p>
        <code>inline</code> is the box alone, for a drawer, a page or a dashboard card.
      </p>
      <DocsDemo name="notifications/Inline" />
    </DocsSection>

    <DocsSection title="Opened">
      <p>
        <code>body</code> is all of it, with its line breaks; without it the description. <code>actions</code> are its buttons, the first tonal; <code>@action</code> says which was pressed. <code>v-model:opened</code> is the one that is open.
      </p>
      <DocsDemo name="notifications/Actions" />
    </DocsSection>

    <DocsSection title="Time">
      <p>
        A date or a timestamp is written as how long ago, in the language of the app, and kept up to date. It depends on the clock, so it is written once the page runs in the browser; give <code>now</code> to write it on the server too. Text, such as <code>Yesterday</code>, is shown as it is.
      </p>
    </DocsSection>

    <DocsSection title="Your own buttons">
      <p>
        The <code>actions</code> slot is in the header, such as a filter or settings, and <code>footer</code> below the list, such as a link to all of them. <code>:tabs="false"</code> leaves out <code>All</code> and <code>Unread</code>, and the button to mark all as read moves to the header.
      </p>
      <DocsDemo name="notifications/Slots" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        Skeletons while the first ones are on their way, a bar over the list when more are. Without any it says so, and in <code>Unread</code> that all are read.
      </p>
      <DocsDemo name="notifications/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, also those of what is inside it under their names: <code>tabsIndicator</code> and <code>tabBadge</code> of the tabs, <code>bellIcon</code> the icon of the bell, <code>popover</code> the popover it opens in. Its width and height are on <code>root</code>: <code>root: 'w-96 max-h-96'</code>.
      </p>
      <DocsDemo name="notifications/Styling" />
    </DocsSection>

    <DocsApi component="MNotifications" />
  </DocsPage>
</template>
