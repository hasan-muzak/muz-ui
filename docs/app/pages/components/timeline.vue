<template>
  <DocsPage
    title="Timeline"
    description="What happened, in order."
    component="MTimeline"
  >
    <DocsPlayground
      component="MTimeline"
      :initial="{
        items: [
          { title: 'Delivered', description: 'Signed by the front desk', time: '14:20', icon: 'check', color: 'success' },
          { title: 'Out for delivery', time: '08:05' },
          { title: 'Arrived in Istanbul', description: 'Sorting centre', time: 'Yesterday' },
          { title: 'Order placed', time: '2 December' },
        ],
      }"
    />

    <DocsDemo name="timeline/Basic" />

    <p>
      <code>items</code> are shown in the order they have. For steps someone has to go through, use a <NuxtLink to="/components/stepper">stepper</NuxtLink>.
    </p>

    <DocsSection title="Activity">
      <p>
        With <code>MTimelineItem</code> an event can have anything in it. <code>heading</code> is a label without a circle, such as a day. All circles share one column, whatever is in them.
      </p>
      <DocsDemo name="timeline/Activity" />
    </DocsSection>

    <DocsSection title="Progress">
      <p>
        <code>line</code> and <code>lineColor</code> of an event are those of the line to the next one. <code>loading</code> is for what is going on now.
      </p>
      <DocsDemo name="timeline/Tracking" />
    </DocsSection>

    <DocsSection title="Time">
      <p>
        <code>time</code> is shown as you write it. Set <code>datetime</code> as well and it is a real <code>&lt;time&gt;</code>. On the other side of the line, the column is as wide as the longest one.
      </p>
      <DocsDemo name="timeline/Time" />
    </DocsSection>

    <DocsSection title="Sides">
      <DocsDemo name="timeline/Sides" />
      <p>
        <code>alternate</code> uses both sides. Where there is no room, as on a phone, everything moves to one side with the time above the title. <code>side</code> on an event keeps that one on a side.
      </p>
      <DocsDemo name="timeline/Alternate" />
    </DocsSection>

    <DocsSection title="Cards">
      <p>
        <code>bordered</code>, <code>elevation</code> and <code>radius</code> change the boxes.
      </p>
      <DocsDemo name="timeline/Cards" />
    </DocsSection>

    <DocsSection title="Horizontal">
      <p>
        It scrolls when there is no room. With <code>align="center"</code> the circle is in the middle of its event, also in a vertical one.
      </p>
      <DocsDemo name="timeline/Horizontal" />
    </DocsSection>

    <DocsSection title="Circles">
      <DocsDemo name="timeline/Dots" />
    </DocsSection>

    <DocsSection title="Line">
      <p>
        <code>lineInset</code> is the space around the circles. <code>extend</code> lets the line fade out at an end, where there is more.
      </p>
      <DocsDemo name="timeline/Line" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>dotSize</code> and <code>gap</code> change one thing at a time.
      </p>
      <DocsDemo name="timeline/Sizes" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches the parts of every event under <code>item</code>: <code>itemTitle</code>, <code>itemTime</code>, <code>itemDot</code>, <code>itemIcon</code>, <code>itemLine</code> and the rest, and the picture's under <code>itemAvatar</code>, such as <code>itemAvatarInitials</code>. An event's own <code>ui</code>, in <code>items</code> or on <code>MTimelineItem</code>, takes the same names without <code>item</code> and wins a conflict.
      </p>
      <DocsDemo name="timeline/Styling" />
    </DocsSection>

    <DocsApi component="MTimeline" />
    <DocsApi component="MTimelineItem" secondary />
  </DocsPage>
</template>
