<template>
  <MLandingFrame class="w-full overflow-hidden rounded-xl border border-outline-variant" color="tertiary">
    <MLandingSection v-for="background in ['dots', 'grid', 'hatch', 'glow']" :key="background" :background="background" pad="sm">
      <code class="text-xs">background="{{ background }}"</code>
    </MLandingSection>
    <MLandingSection background="hatch" background-span="full" pad="sm">
      <code class="text-xs">background-span="full"</code>
    </MLandingSection>
    <MLandingSection scheme="dark" background="grid" divider="both">
      <MSectionHeader title="A dark band in a light page" description="scheme=&quot;dark&quot; gives the band its own background, lines and text." align="center" />
    </MLandingSection>
  </MLandingFrame>
</template>
