<template>
  <div class="flex w-full flex-col gap-6">
    <MLandingFrame
      v-for="layout in ['centered', 'split', 'start', 'overlap', 'minimal']"
      :key="layout"
      class="overflow-hidden rounded-xl border border-outline-variant"
    >
      <MHero
        :layout="layout"
        :announcement="`layout=&quot;${layout}&quot;`"
        announcement-href="#layouts"
        title="Ship the web app, not the servers"
        description="Acme builds, deploys and watches your app on a network close to every visitor."
        divider="none"
      >
        <template #actions>
          <MButton>Start for free</MButton>
          <MButton variant="outlined">
            Book a demo
          </MButton>
        </template>
        <template v-if="layout !== 'minimal'" #media>
          <DocsLandingScreen :compact="layout === 'split'" />
        </template>
      </MHero>
    </MLandingFrame>
  </div>
</template>
