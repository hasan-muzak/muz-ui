<script setup lang="ts">
import { makeLogs } from '../../demos/log-viewer/logs'

const entries = makeLogs(200)
</script>

<template>
  <DocsPage
    title="Log viewer"
    description="Log entries by the thousand, loaded as you scroll, followed live, expanded to their payload."
    component="MLogViewer"
  >
    <DocsPlayground
      component="MLogViewer"
      :initial="{ entries, title: 'Query results', height: 360, class: 'w-full' }"
      :hide="['entries', 'rowKey', 'columns', 'hiddenColumns', 'expanded', 'detail', 'formatTime', 'onLoadOlder', 'onLoadNewer', 'severityNames', 'countText', 'newEntriesText', 'timeZones']"
    />

    <DocsDemo name="log-viewer/Basic" />

    <p>
      <code>entries</code> are any objects, the oldest first, as a log is written: a <code>time</code>, a <code>severity</code>, a <code>message</code> and the <code>source</code> it comes from, which is a small chip before the message. Everything else in an entry is shown when it is expanded, pretty-printed, and can be copied. Entries are told apart by their <code>id</code>, or what <code>rowKey</code> says; that is how the place stays when older entries come in above.
    </p>
    <p>
      It begins at the newest entry, at the bottom; <code>start="oldest"</code> begins at the top. Timestamps and messages are in the monospace font, the lines as dense as the rest of the library. Each level of Cloud Logging has an icon: <code>default</code>, <code>debug</code>, <code>info</code>, <code>notice</code>, <code>warning</code>, <code>error</code>, <code>critical</code>, <code>alert</code> and <code>emergency</code>; the names other loggers use, such as <code>warn</code>, <code>fatal</code> or <code>trace</code>, are read as these.
    </p>

    <DocsSection title="Thousands of entries">
      <p>
        Only the lines in view are in the page, so 20,000 scroll as 20 do. Lines that are expanded or wrapped are measured. The server and the first render in the browser have the newest 50 lines, at the bottom of the box by CSS, so the page shows them before any script has run.
      </p>
      <DocsDemo name="log-viewer/Virtual" />
    </DocsSection>

    <DocsSection title="From a server">
      <p>
        With <code>server</code> the viewer never thinks it has all entries. <code>hasOlder</code> says there are more above, and near the top it calls <code>@load-older</code>; <code>hasNewer</code> and <code>@load-newer</code> do the same at the bottom. When the listener returns a promise the viewer waits for it, shows that it loads, and offers to try again when it fails; otherwise <code>loadingOlder</code> and <code>loadingNewer</code> say it. Entries that come in above do not move what is in view.
      </p>
      <p>
        <code>v-model:search</code> and <code>v-model:min-severity</code> are what the server should look for, and <code>total</code> how many it found. Without <code>server</code> the viewer searches and filters itself. <code>loading</code> is for a new result, such as after a search: a bar, or skeletons while there are no entries. The <code>start</code> slot takes the place of "No older entries", such as for a button that widens the time range.
      </p>
      <DocsDemo name="log-viewer/Server" />
    </DocsSection>

    <DocsSection title="Live">
      <p>
        <code>v-model:live</code> adds a switch to the header. While it is on and the viewer is at the bottom, it follows new entries. Scroll up to read, and new entries are counted on a button that goes back to them. Jump to now does the same at any time; with <code>hasNewer</code> it also sends <code>@jump-to-now</code>, for the app to load the newest entries.
      </p>
      <DocsDemo name="log-viewer/Live" />
    </DocsSection>

    <DocsSection title="Columns and details">
      <p>
        <code>columns</code> adds values of the entries between the timestamp and the summary, with a <code>#cell-&lt;key&gt;</code> slot each. Configure shows and hides them, with the severity, timestamp and source, in <code>v-model:hidden-columns</code>; it also chooses the time zone (<code>v-model:time-zone</code>, <code>UTC</code> by default, as the server does not know the visitor's) and whether long lines wrap (<code>v-model:wrap</code>).
      </p>
      <p>
        Click a line, press Enter, or the arrow to the side to expand it. <code>detail</code> chooses what is shown of it, the <code>#detail</code> slot replaces it, such as with an <code>MCodeBlock</code>, and <code>#entry-actions</code> adds buttons beside Copy. The <code>footer</code> slot is a bar below. <code>@row-click</code> takes the click instead, such as to open a side panel.
      </p>
      <DocsDemo name="log-viewer/Columns" />
    </DocsSection>

    <DocsSection title="With a histogram">
      <p>
        <code>@viewing</code> gives the times of the lines in view, for an <code>MHistogram</code> to show where the list is. <code>scrollToTime</code> goes to the bar that was clicked.
      </p>
      <DocsDemo name="log-viewer/Histogram" />
    </DocsSection>

    <DocsSection title="Loading, empty and errors">
      <p>
        Without entries, <code>loading</code> shows skeleton lines, and nothing to show is a small <code>MEmptyState</code> with <code>emptyText</code> and <code>emptyDescription</code>. <code>error</code> says what went wrong in its place; <code>empty-actions</code> is for a button to try again.
      </p>
      <DocsDemo name="log-viewer/States" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, from <code>header</code> and <code>entry</code> to the colours of the JSON (<code>jsonKey</code>, <code>jsonString</code>, <code>jsonNumber</code>, <code>jsonLiteral</code>), and the components inside under their names: <code>search</code>, the menus <code>severityMenu</code> and <code>configMenu</code> with their buttons <code>severityButton</code> and <code>configButton</code>, their rows <code>severityItem</code> and <code>configItem</code>, <code>liveButton</code>, <code>nowButton</code>, <code>fullscreenButton</code>, <code>retry</code>, <code>jump</code>, <code>copy</code>, <code>highlight</code>, <code>progress</code>, <code>skeleton</code> and <code>emptyState</code>. Messages are in the monospace font; <code>message: 'font-sans'</code> changes that.
      </p>
      <DocsDemo name="log-viewer/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <p>
        The list is an ARIA feed: one line is a stop of Tab, the arrows, Page Up, Page Down, Home and End go to the others and bring more as they get near an end. Enter and Space expand a line, the arrows to the sides open and close it, and Ctrl+C or Cmd+C copies it when no text is selected. Escape leaves full screen.
      </p>
    </DocsSection>

    <DocsApi component="MLogViewer" />
  </DocsPage>
</template>
