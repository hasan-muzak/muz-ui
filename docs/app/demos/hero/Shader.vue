<template>
  <div class="flex w-full flex-col gap-6">
    <MLandingFrame class="overflow-hidden rounded-xl border border-outline-variant" color="info">
      <MHero
        shader="mesh"
        :shader-props="{ pointer: true }"
        announcement="shader=&quot;mesh&quot;, between the rails"
        title="Ship the web app, not the servers"
        description="The shader fills the hero between the rails; the lines are drawn over it, and a fade keeps the text readable."
        divider="both"
      >
        <template #actions>
          <MButton>Start for free</MButton>
          <MButton variant="outlined">
            Book a demo
          </MButton>
        </template>
      </MHero>
    </MLandingFrame>
    <MLandingFrame look="contrast" class="overflow-hidden rounded-xl border border-outline-variant" color="tertiary">
      <MHero
        shader="aurora"
        scrim="none"
        layout="start"
        announcement="look=&quot;contrast&quot;"
        title="Inference close to every user"
        description="A dark band with an aurora behind light text."
        size="xl"
      >
        <template #actions>
          <MButton>Start building</MButton>
          <MButton variant="outlined">
            Talk to us
          </MButton>
        </template>
      </MHero>
    </MLandingFrame>
    <MLandingFrame look="soft" class="overflow-hidden rounded-xl border border-outline-variant" color="success">
      <MHero
        shader="lines"
        scrim="tint"
        layout="split"
        title="Friendly deploys for small teams"
        description="scrim=&quot;tint&quot; lays a veil over the whole shader."
      >
        <template #actions>
          <MButton>Try it free</MButton>
        </template>
        <template #media>
          <DocsLandingScreen compact />
        </template>
      </MHero>
    </MLandingFrame>
  </div>
</template>
