<template>
  <DocsPage
    title="Landing frame"
    description="The page of a landing site: a column between two rails, and the look of every block in it."
    component="MLandingFrame"
  >
    <DocsPlayground
      component="MLandingFrame"
      :initial="{ class: 'w-full overflow-hidden rounded-xl border border-outline-variant' }"
      :slots="{ default: '<MLandingSection><MSectionHeader title=&quot;A section&quot; description=&quot;Lines and marks come from the frame.&quot; /></MLandingSection><MLandingSection :columns=&quot;3&quot;><p>One</p><p>Two</p><p>Three</p></MLandingSection>' }"
    />

    <p>
      A landing page is a frame with sections in it, one after the other. The frame sets the width of the column (<code>--mz-page-width</code>, 75rem), the space inside its rails (<code>--mz-page-gutter</code>) and the look; the sections draw the lines across, and a mark where a line meets a rail. A block made for a landing page (a header, pricing, a footer) is put in a section and draws no rails of its own.
    </p>
    <DocsDemo name="landing-frame/Basic" />
    <p>
      The <NuxtLink to="/examples/landing-studio">landing studio</NuxtLink> is a whole page of an invented product made of every landing block, full screen, with a panel for the look, the colour, the theme and scheme, the display font, every block's props, the order of the blocks and five presets. Its state is the address, so a page set up there can be shared, and <em>Copy code</em> gives its template.
    </p>
    <p>
      Whole pages: <NuxtLink to="/examples/landing">lined</NuxtLink>, <NuxtLink to="/examples/landing?look=plain">plain</NuxtLink>, <NuxtLink to="/examples/landing?look=cards">cards</NuxtLink>, <NuxtLink to="/examples/landing?look=contrast">contrast</NuxtLink>, <NuxtLink to="/examples/landing?look=soft">soft</NuxtLink>, and three compositions of their own: <NuxtLink to="/examples/landing-bold">bold</NuxtLink>, <NuxtLink to="/examples/landing-soft">soft</NuxtLink> and <NuxtLink to="/examples/landing-editorial">editorial</NuxtLink>, a page on paper with a serif, square corners and its own palette given as tokens.
    </p>

    <DocsSection title="Looks">
      <p>
        <code>look</code> is one switch for the whole page, and every landing block reads it: <code>lined</code> (rails, lines and marks, small corners), <code>plain</code> (no lines, more space), <code>cards</code> (floating cards on a muted page), <code>contrast</code> (strong lines, square corners, heavy type, dark bands) and <code>soft</code> (tinted surfaces and glows of <code>color</code>, round shapes). A block's own <code>look</code> wins. Buttons inside take corners that fit the look, unless they have a <code>radius</code>.
      </p>
      <DocsDemo name="landing-frame/Looks" />
    </DocsSection>

    <DocsSection title="Marks and guides">
      <p>
        <code>mark</code> is the shape where lines cross: <code>plus</code>, <code>square</code>, <code>dot</code>, <code>circle</code>, <code>diamond</code> (a star whose points thin into the lines) or <code>none</code>; <code>square</code> by default, the same mark the landing blocks draw in their grids. Marks are an odd number of pixels, so a 1px line runs through their middle at every width and zoom. <code>lines="page"</code> keeps the lines between the rails. <code>guides</code> draws thin column lines through every section, behind the content, with marks where they meet the lines; they line up with the cells of a section with as many <code>columns</code>.
      </p>
      <DocsDemo name="landing-frame/Marks" />
    </DocsSection>

    <DocsSection title="The edge">
      <p>
        <code>edge</code> draws a strip of pattern outside each rail in the frame's colour, which fades towards the window's edge.
      </p>
      <DocsDemo name="landing-frame/Edge" />
    </DocsSection>

    <DocsSection title="A palette of its own">
      <p>
        A page gets its own paper, ink and accent from the <code>tokens</code> of an <code>MProvider</code> around the frame. Give every colour as a pair, light and dark: <code>'color-background': ['#f9f8f6', '#12110f']</code>. A colour given as one value is the same in both schemes, so a dark band inside the page would stay light.
      </p>
    </DocsSection>

    <DocsSection title="For blocks">
      <p>
        Blocks that go in a section use the frame's custom properties, so everything matches: <code>--mz-page-width</code>, <code>--mz-page-gutter</code>, <code>--mz-page-margin</code> (outside the rails), <code>--mz-section-pad</code>, <code>--mz-frame-line</code> for lines (<code>border-(--mz-frame-line)</code>, 1px), <code>--mz-frame-mark</code> and <code>--mz-font-display</code> for headlines (<code>font-(family-name:--mz-font-display)</code>). <code>useLandingLook(() =&gt; props.look)</code> gives a block the look in effect.
      </p>
    </DocsSection>

    <DocsApi component="MLandingFrame" />
  </DocsPage>
</template>
