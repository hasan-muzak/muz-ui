<template>
  <DocsPage
    title="Hero"
    description="The first band of a landing page: an announcement, a large title, calls to action, a form, media and logos."
    component="MHero"
  >
    <DocsPlayground
      component="MHero"
      :initial="{ announcement: 'Acme 4.0 is here', title: 'Ship the web app, not the servers', description: 'Acme builds, deploys and watches your app on a network close to every visitor.', class: 'w-full border border-outline-variant' }"
      :slots="{ actions: '<MButton>Start for free</MButton><MButton variant=&quot;outlined&quot;>Book a demo</MButton>' }"
      :hide="['announcementTo']"
    />

    <p>
      A hero is a section of its own, with the section's lines, marks and patterns. Its title is display type that grows with the width of the band, between a floor and a ceiling, so it is large on a desktop and still fits a phone; the text under it stays small. Buttons in <code>actions</code> and fields in <code>form</code> are a step larger than in the app.
    </p>

    <DocsSection title="Layouts">
      <p>
        <code>centered</code>, <code>split</code> (the media beside the text), <code>start</code> (the actions at the end, a large media below), <code>overlap</code> (the text on a dark band, the media reaching out of it) and <code>minimal</code> (one line). <code>media-frame</code> puts the media in a box that fits the look.
      </p>
      <DocsDemo name="hero/Layouts" />
    </DocsSection>

    <DocsSection title="A form and logos">
      <p>
        The <code>form</code> slot is for a field to start with, such as an address to try; <code>logos</code> is a row at the end. <code>background</code> and <code>guides</code> are the section's.
      </p>
      <DocsDemo name="hero/Form" />
    </DocsSection>

    <DocsSection title="A shader behind it">
      <p>
        <code>shader</code> takes a preset of <code>MShader</code> by name, or <code>{ fragment, uniforms }</code> of your own; <code>shader-props</code> passes the rest (<code>pointer</code>, <code>speed</code>, <code>poster</code>). In <code>lined</code> it fills the band between the rails, under the lines; in the other looks it spans the window. <code>scrim</code> keeps the text readable: <code>fade</code> (the default with a shader) lays the page's colour behind the text, <code>tint</code> a veil over all of it, <code>none</code> nothing. In <code>contrast</code> the band is dark, and so is the shader.
      </p>
      <DocsDemo name="hero/Shader" />
    </DocsSection>

    <DocsSection title="Looks">
      <p>
        In <code>contrast</code> the hero is a dark band unless <code>scheme</code> says otherwise; in <code>soft</code> it has a glow of the tone.
      </p>
      <DocsDemo name="hero/Looks" />
    </DocsSection>

    <DocsApi component="MHero" />
  </DocsPage>
</template>
