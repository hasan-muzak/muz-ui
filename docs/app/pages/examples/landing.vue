<script setup lang="ts">
import type { FeatureItem, LandingLook } from '@muz/ui'
import { brands } from '../../demos/logo-cloud/brands'
import { faq, plans } from '../../demos/pricing/data'
import { acmeLogo, columns, legal, social } from '../../demos/site-footer/site'
import { items } from '../../demos/site-header/items'
import { figures } from '../../demos/stats/figures'
import { quotes } from '../../demos/testimonials/people'

// A whole landing page made of the landing blocks, without the docs around it. `?look=` shows
// it in each look; the frame passes the look to every block.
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
/** The accent of this palette is near black; soft is a tint of it, so it gets a colour. */
const color = computed(() => look.value === 'soft'
  ? 'info'
  : 'primary')
const url = ref('https://example.com')
const period = ref('year')

const platform = [
  { icon: 'bolt', title: 'Deploys in seconds', text: 'Push to main and the new version serves traffic before the build log scrolls away.' },
  { icon: 'undo', title: 'Rollbacks by themselves', text: 'When errors rise after a deploy, Acme goes back to the last good one and tells you why.' },
  { icon: 'public', title: 'Close to everyone', text: 'Forty regions answer from the one nearest the visitor, with no setting to choose.' },
]
const bento: FeatureItem[] = [
  {
    icon: 'preview',
    title: 'A link for every branch',
    description: 'Each pull request gets its own address, with the comments of the team on the page itself.',
    colSpan: 2,
    rowSpan: 2,
  },
  { icon: 'monitoring', title: 'Logs that read like a story', description: 'Every request, build and rollback in one timeline you can search.' },
  {
    icon: 'lock',
    title: 'Secrets stay secret',
    description: 'Keys are encrypted at rest and rotated for you.',
    featured: true,
  },
  {
    icon: 'terminal',
    title: 'From the terminal',
    description: 'Deploy, roll back and tail logs with one command.',
    colSpan: 2,
  },
]
</script>

<template>
  <MLandingFrame :look="look" :color="color">
    <MSiteHeader :items="items" brand="Acme" logo="deployed_code">
      <template #actions>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/landing-frame">
          Docs
        </MButton>
        <MButton size="sm" href="#start">
          Start for free
        </MButton>
      </template>
      <template #narrow-actions>
        <MButton size="sm" href="#start">
          Start
        </MButton>
      </template>
    </MSiteHeader>

    <!-- The site header draws the line under itself. -->
    <MHero
      divider="none"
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
        <form class="flex w-full max-w-md gap-2" @submit.prevent>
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

    <MLandingSection pad="sm">
      <MLogoCloud label="Trusted by teams at" :items="brands" marquee />
    </MLandingSection>

    <MLandingSection>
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

    <!-- The section's own grid of cells. -->
    <MLandingSection :columns="3">
      <div v-for="feature in platform" :key="feature.title" class="flex flex-col gap-3">
        <MIcon :name="feature.icon" class="text-tone [--mz-icon-size:1.25rem]" />
        <h3 class="text-sm font-medium">
          {{ feature.title }}
        </h3>
        <p class="text-sm/6 text-on-surface-variant">
          {{ feature.text }}
        </p>
      </div>
    </MLandingSection>

    <MLandingSection v-if="look === 'lined' || look === 'contrast'" pad="sm" background="hatch" />

    <MLandingSection flush>
      <MFeatureGrid layout="bento" :items="bento" title="Built for the busy path" description="The parts of the platform teams use every day.">
        <template #media="{ index }">
          <div v-if="index === 0" class="px-6 pb-6">
            <DocsLandingScreen compact />
          </div>
        </template>
      </MFeatureGrid>
    </MLandingSection>

    <MLandingSection flush>
      <MStats :items="figures" title="Numbers we are proud of" />
    </MLandingSection>

    <MLandingSection flush>
      <MTestimonials :items="quotes" title="Loved by teams that ship" :ui="{ header: 'px-(--mz-page-gutter)' }" />
    </MLandingSection>

    <MLandingSection id="pricing" pad="sm">
      <MSectionHeader eyebrow="Pricing" title="Free until it matters" description="Start on the free plan and pay for what you use once your app grows." align="center" />
    </MLandingSection>

    <MLandingSection flush pad="sm" divider="none">
      <MPricingPlans v-model:period="period" :plans="plans" />
    </MLandingSection>

    <MLandingSection>
      <MFaq title="Questions" description="The short answers." :items="faq" />
    </MLandingSection>

    <MLandingSection id="start">
      <MCta
        title="Your next deploy could be on Acme"
        description="Connect a repository in a minute. No card needed."
        :actions="[
          { label: 'Start for free', href: '#start', trailingIcon: 'arrow_forward' },
          { label: 'Talk to us', href: '#start' },
        ]"
      />
    </MLandingSection>

    <MLandingSection pad="none" divider="top">
      <MSiteFooter
        brand="Acme"
        :logo="acmeLogo"
        description="The platform for teams that ship. Deploy, observe and scale from one place."
        :columns="columns"
        :social="social"
        copyright="© 2026 Acme, Inc."
        :legal="legal"
      />
    </MLandingSection>

    <!-- Only for this page: the looks to compare. -->
    <nav class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-outline-variant bg-surface p-1 shadow-elevation-2" aria-label="Looks">
      <MButton v-for="name in looks" :key="name" :to="`/examples/landing?look=${name}`" :variant="name === look ? 'tonal' : 'text'" size="sm" radius="full">
        {{ name }}
      </MButton>
    </nav>
  </MLandingFrame>
</template>
