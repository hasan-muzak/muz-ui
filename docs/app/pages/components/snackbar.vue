<script setup lang="ts">
import { MCodeBlock } from '@badelellc/ui/code'

const setup = `<template>
  <NuxtPage />
  <MSnackbarHost />
</template>`

const outside = `// Vue
export const muz = createMuz()
muz.snackbar.error('The server does not answer')

// Nuxt, in a plugin or middleware
const { $muz } = useNuxtApp()
$muz.snackbar.error('The server does not answer')`
</script>

<template>
  <DocsPage
    title="Snackbar"
    description="Short messages about what just happened. They wait for their turn and leave by themselves."
    component="MSnackbar"
  >
    <DocsPlayground
      component="MSnackbar"
      :initial="{ title: 'Project archived', color: 'success', closable: true }"
      :slots="{ actions: '<MButton>Undo</MButton>' }"
    />

    <DocsSection title="Setup">
      <p>
        Put one host in your root component. After that, any component can show a message.
      </p>
      <MCodeBlock :code="setup" lang="vue" />
    </DocsSection>

    <DocsSection title="Basic">
      <p>
        <code>useSnackbar()</code> gives you the app's queue. A text is enough, and the second argument takes the props below.
      </p>
      <DocsDemo name="snackbar/Basic" />

      <DocsSection title="Action" :level="3">
        <p>
          The snackbar closes after it. It also stays twice as long, so that there is time to press.
        </p>
        <DocsDemo name="snackbar/Action" />
      </DocsSection>

      <DocsSection title="Status" :level="3">
        <p>
          <code>success</code>, <code>error</code>, <code>warning</code> and <code>info</code> set the colour and the icon.
        </p>
        <DocsDemo name="snackbar/Status" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Queue">
      <p>
        Three are shown at once, and the others wait. Set <code>max</code> on the host for another number.
      </p>
      <p>
        The same message is not shown twice: it starts its time again. An error goes before other messages that wait.
      </p>
      <DocsDemo name="snackbar/Queue" />

      <DocsSection title="One at a time" :level="3">
        <p>
          As in the Material guidelines.
        </p>
        <DocsDemo name="snackbar/OneAtATime" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Promise">
      <p>
        One snackbar from start to end. The promise is returned, so you can still wait for it.
      </p>
      <DocsDemo name="snackbar/Promise" />

      <DocsSection title="Update" :level="3">
        <p>
          <code>show</code> returns <code>update</code>, <code>close</code>, <code>id</code> and <code>closed</code>, a promise with the reason it closed. A <code>loading</code> snackbar stays until you change it.
        </p>
        <DocsDemo name="snackbar/Update" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="Duration">
      <p>
        Five seconds, or what <code>duration</code> says on the host or the message. <code>false</code> keeps it there. With an <code>id</code>, the next message with the same one takes its place.
      </p>
      <DocsDemo name="snackbar/Persistent" />
    </DocsSection>

    <DocsSection title="Position">
      <p>
        A <code>position</code> is for the whole host. For a second place, make another queue with <code>createSnackbarQueue()</code>.
      </p>
      <DocsDemo name="snackbar/Position" />
    </DocsSection>

    <DocsSection title="Over a dialog">
      <DocsDemo name="snackbar/Dialog" />
    </DocsSection>

    <DocsSection title="Content">
      <DocsDemo name="snackbar/Content" />
    </DocsSection>

    <DocsSection title="Variants">
      <p>
        To use one everywhere, set it once: <code>defaults: { MSnackbar: { variant: 'elevated' } }</code>.
      </p>
      <DocsDemo name="snackbar/Variants" />
    </DocsSection>

    <DocsSection title="Colour">
      <DocsDemo name="snackbar/Colors" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="snackbar/Sizes" />
    </DocsSection>

    <DocsSection title="Radius">
      <DocsDemo name="snackbar/Radius" />
    </DocsSection>

    <DocsSection title="Elevation and border">
      <DocsDemo name="snackbar/Elevation" />
    </DocsSection>

    <DocsSection title="Animation">
      <DocsDemo name="snackbar/Animation" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, also those of the buttons and the spinner inside it: <code>action</code> is each button of <code>action</code>, <code>actionLabel</code> its text, <code>spinnerArc</code> the turning arc while <code>loading</code>. On <code>MSnackbarHost</code>, <code>snackbarTitle</code> and the like reach every snackbar it shows.
      </p>
      <DocsDemo name="snackbar/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        The host's slots change a part of every snackbar, and its <code>default</code> slot all of it. <code>data</code> is yours.
      </p>
      <DocsDemo name="snackbar/Customization" />
    </DocsSection>

    <DocsSection title="Outside components">
      <p>
        <code>useSnackbar()</code> only works in <code>setup</code>. Elsewhere, such as in an API client, use the instance.
      </p>
      <MCodeBlock :code="outside" lang="ts" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Messages are read out without moving focus: errors at once, the others when the screen reader is done. <MKbd keys="F8" /> goes to them, and <MKbd keys="escape" /> closes the one with focus. Focus then goes back to where it was.
      </p>
      <p>
        The time stops under the pointer, while something in there has focus, and while the window does not. In a tab in the background it starts when you are back. A swipe towards the edge closes a snackbar.
      </p>
      <p>
        Do not put anything in a snackbar that people cannot find or do elsewhere.
      </p>
    </DocsSection>

    <DocsApi component="MSnackbar" />
    <DocsApi component="MSnackbarHost" />
  </DocsPage>
</template>
