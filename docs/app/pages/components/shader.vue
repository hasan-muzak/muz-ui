<template>
  <DocsPage
    title="Shader"
    description="A fragment shader behind content, in the theme's colours, with a gradient until it draws."
    component="MShader"
  >
    <DocsPlayground
      component="MShader"
      :initial="{ preset: 'mesh', pointer: true, class: 'h-80 w-full rounded-xl border border-outline-variant' }"
      :hide="['fragment', 'uniforms', 'poster']"
    />

    <p>
      <code>MShader</code> draws a fragment shader on a canvas with plain WebGL, under its default slot. The server and the first render have only the fallback, a gradient of the tone (or <code>poster</code>); the canvas starts after mounting and fades in with its first frame, so nothing differs at hydration. It draws only while it is on screen and the tab is visible, at most <code>dpr</code> device pixels per pixel (2), and draws one still frame with animations off or reduced motion. Without WebGL, or when the context is lost, the fallback stays.
    </p>

    <DocsSection title="Presets">
      <p>
        <code>mesh</code>, <code>aurora</code>, <code>grain</code>, <code>dots</code>, <code>lines</code>, <code>plasma</code> and <code>halftone</code> are made of the tone and the surface where the shader is, so they follow <code>color</code>, the theme and the scheme. With <code>pointer</code>, <code>mesh</code> and <code>dots</code> follow the pointer. They are quiet on purpose: they sit behind text.
      </p>
      <DocsDemo name="shader/Presets" />
    </DocsSection>

    <DocsSection title="Your own shader">
      <p>
        <code>fragment</code> takes GLSL ES 1.0, or 3.0 when it starts with <code>#version 300 es</code>. Every shader is given <code>u_time</code>, <code>u_resolution</code>, <code>u_dpr</code>, <code>u_mouse</code>, <code>u_scheme</code> (0 light, 1 dark) and the colours <code>u_tone</code>, <code>u_surface</code> and <code>u_onSurface</code>; <code>SHADER_HEADER</code> declares them all. <code>uniforms</code> sets the shader's own: numbers, arrays for vectors, and CSS colours for a <code>vec3</code>, read again in the next frame when they change. A shader that does not compile sends <code>@error</code> with the compiler's log, and warns in development.
      </p>
      <DocsDemo name="shader/Custom" />
    </DocsSection>

    <DocsApi component="MShader" />
  </DocsPage>
</template>
