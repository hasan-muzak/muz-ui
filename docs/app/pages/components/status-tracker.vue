<script setup lang="ts">
import { uptime } from '../../demos/status-tracker/uptime'

const items = uptime()
</script>

<template>
  <DocsPage
    title="Status tracker"
    description="A row of small bars, one per day or check: the history of a status."
    component="MStatusTracker"
  >
    <DocsPlayground
      component="MStatusTracker"
      :initial="{ items, title: 'API', summary: '99.95% uptime', start: '90 days ago', end: 'Today', class: 'w-full max-w-2xl' }"
      :hide="['items']"
    />

    <DocsDemo name="status-tracker/Basic" />

    <p>
      Each item is a bar in the colour of its <code>status</code>, oldest first, and the bars share the width equally: 90 days fit as well as 30. Point at a bar, or reach it with the keyboard, and its tooltip shows the <code>date</code> and the <code>label</code>, while the other bars step back.
    </p>

    <DocsSection title="Statuses">
      <p>
        The states are those of the <NuxtLink to="/components/status-dot">status dot</NuxtLink>, with the same colours. A bar without a status is <code>unknown</code>, and <code>color</code> takes any accent family in place of its status's.
      </p>
      <DocsDemo name="status-tracker/Statuses" />
    </DocsSection>

    <DocsSection title="Header and captions">
      <p>
        <code>title</code> and <code>summary</code> are above the bars, <code>start</code> and <code>end</code> under the first and the last. Each has a slot of the same name for markup. The title also names the bars for screen readers.
      </p>
      <DocsDemo name="status-tracker/Header" />
    </DocsSection>

    <DocsSection title="Keyboard and tooltips">
      <p>
        The bars are one stop for <kbd>Tab</kbd>, which lands on the latest. The arrow keys, <kbd>Home</kbd> and <kbd>End</kbd> go from bar to bar and open their tooltips, so 90 bars do not take 90 presses of <kbd>Tab</kbd> to get past. Screen readers hear each bar as its date and label. The <code>tooltip</code> slot replaces what a tooltip says under the date.
      </p>
      <DocsDemo name="status-tracker/Tooltip" />
    </DocsSection>

    <DocsSection title="Sizes">
      <p>
        <code>size</code> sets the height of the bars, from 16px to 48px, and the size of the text.
      </p>
      <DocsDemo name="status-tracker/Sizes" />
    </DocsSection>

    <DocsSection title="Loading and empty">
      <p>
        While <code>loading</code> without items, skeletons stand in for the bars. Without items, made-up bars are behind <code>emptyText</code>. Both are <code>placeholderBars</code> wide.
      </p>
      <DocsDemo name="status-tracker/Loading" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>header</code>, <code>title</code>, <code>summary</code>, <code>bars</code>, <code>bar</code>, <code>footer</code>, <code>start</code>, <code>end</code>, the empty state (<code>empty</code>, <code>ghost</code>, <code>emptyText</code>), <code>skeleton</code> with the skeleton's parts under it, and in the tooltips <code>tooltip</code> (<code>tooltipArrow</code>), <code>detailDate</code> and the status dot under <code>dot</code> (<code>dotLabel</code>). An item's own <code>ui</code> is added to that of its bar and its tooltip.
      </p>
      <DocsDemo name="status-tracker/Styling" />
    </DocsSection>

    <DocsApi component="MStatusTracker" />
  </DocsPage>
</template>
