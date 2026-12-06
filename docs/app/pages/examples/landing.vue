<script setup lang="ts">
import type { LandingLook } from '@muz/ui'

// A whole landing page, without the docs around it. `?look=` shows it in each look.
definePageMeta({ bare: true })

const route = useRoute()
const looks: LandingLook[] = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
]
const look = computed<LandingLook>(() => looks.includes(route.query.look as LandingLook)
  ? route.query.look as LandingLook
  : 'lined')
const url = ref('https://example.com')

const features = [
  { icon: 'bolt', title: 'Deploys in seconds', text: 'Push to main and the new version serves traffic before the build log scrolls away.' },
  { icon: 'undo', title: 'Rollbacks by themselves', text: 'When errors rise after a deploy, Acme goes back to the last good one and tells you why.' },
  { icon: 'public', title: 'Close to everyone', text: 'Forty regions answer from the one nearest the visitor, with no setting to choose.' },
]
</script>

<template>
  <MLandingFrame :look="look">
    <!-- B: site header -->
    <MLandingSection bare pad="none">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
        <span class="flex items-center gap-2 text-sm font-medium">
          <MIcon name="deployed_code" />
          Acme
        </span>
        <span class="me-auto font-mono text-[0.6875rem] text-muted">B: site header</span>
        <nav class="flex flex-wrap gap-1" aria-label="Looks">
          <MButton v-for="name in looks" :key="name" :to="`/examples/landing?look=${name}`" :variant="name === look ? 'tonal' : 'text'" size="sm">
            {{ name }}
          </MButton>
        </nav>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/landing-frame">
          Docs
        </MButton>
      </div>
    </MLandingSection>

    <MHero
      announcement="Acme 4.0 is here: previews for every branch"
      announcement-href="#news"
      description="Acme builds, deploys and watches your web app on a network close to every visitor. Connect a repository and the next push is live."
      :guides="look === 'lined' ? 4 : undefined"
      :background="look === 'lined' ? 'dots' : undefined"
    >
      <template #title>
        Ship the web app, <span class="text-tone">not the servers</span>
      </template>
      <template #actions>
        <MButton icon="rocket_launch">
          Start for free
        </MButton>
        <MButton variant="outlined">
          Book a demo
        </MButton>
      </template>
      <template #form>
        <form class="flex gap-2" @submit.prevent>
          <MTextField v-model="url" aria-label="Address of your site" leading-icon="link" class="grow" />
          <MButton type="submit" variant="tonal">
            Try it
          </MButton>
        </form>
      </template>
      <template #media>
        <DocsLandingScreen />
      </template>
    </MHero>

    <!-- D: logo cloud -->
    <MLandingSection pad="sm">
      <DocsLandingSlot label="D: logo cloud" />
    </MLandingSection>

    <MLandingSection pad="md">
      <MSectionHeader
        eyebrow="Platform"
        title="Everything between git push and a page that loads"
        description="Builds, previews, a network and the numbers to watch it by, in one place and on one bill."
        layout="split"
      >
        <template #actions>
          <MButton variant="outlined" trailing-icon="arrow_forward">
            See the platform
          </MButton>
        </template>
      </MSectionHeader>
    </MLandingSection>

    <!-- D: feature grid -->
    <MLandingSection :columns="3">
      <div v-for="feature in features" :key="feature.title" class="flex flex-col gap-3">
        <MIcon :name="feature.icon" class="text-tone [--mz-icon-size:1.25rem]" />
        <h3 class="text-sm font-medium">
          {{ feature.title }}
        </h3>
        <p class="text-sm/6 text-on-surface-variant">
          {{ feature.text }}
        </p>
      </div>
    </MLandingSection>

    <MLandingSection pad="sm" background="hatch" />

    <!-- D: bento -->
    <MLandingSection :columns="4">
      <div class="flex min-h-64 flex-col justify-between gap-6 @2xl/section:col-span-2 @2xl/section:row-span-2">
        <MSectionHeader eyebrow="Previews" title="A link for every branch" size="sm" description="Each pull request gets its own address, with the comments of the team on the page itself." />
        <div class="overflow-hidden rounded-md border border-(--mz-frame-line)">
          <DocsLandingScreen compact />
        </div>
      </div>
      <div class="flex flex-col gap-2">
        <span class="text-3xl font-medium tracking-tight">40</span>
        <span class="text-sm text-on-surface-variant">regions</span>
      </div>
      <div class="flex flex-col gap-2">
        <span class="text-3xl font-medium tracking-tight">99.99%</span>
        <span class="text-sm text-on-surface-variant">uptime last year</span>
      </div>
      <div class="flex flex-col gap-2 @2xl/section:col-span-2">
        <span class="text-sm font-medium">Logs that read like a story</span>
        <span class="text-sm/6 text-on-surface-variant">Every request, build and rollback in one timeline you can search.</span>
      </div>
    </MLandingSection>

    <!-- C: pricing -->
    <MLandingSection>
      <MSectionHeader eyebrow="Pricing" title="Free until it matters" description="Start on the free plan and pay for what you use once your app grows." align="center" />
      <DocsLandingSlot label="C: pricing" class="mt-12" />
    </MLandingSection>

    <!-- D: CTA -->
    <MLandingSection scheme="dark" background="grid">
      <MSectionHeader title="Your next deploy could be on Acme" description="Connect a repository in a minute. No card needed." align="center" size="lg">
        <template #actions>
          <MButton icon="rocket_launch">
            Start for free
          </MButton>
          <MButton variant="text">
            Talk to us
          </MButton>
        </template>
      </MSectionHeader>
    </MLandingSection>

    <!-- D: footer -->
    <MLandingSection pad="sm" divider="both">
      <DocsLandingSlot label="D: footer" />
    </MLandingSection>
  </MLandingFrame>
</template>
