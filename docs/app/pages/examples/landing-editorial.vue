<script setup lang="ts">
import type { FeatureItem, TestimonialItem } from '@muz/ui'
import EditorialCurve from '../../demos/landing-editorial/EditorialCurve.vue'
import EditorialPanel from '../../demos/landing-editorial/EditorialPanel.vue'
import EditorialPortrait from '../../demos/landing-editorial/EditorialPortrait.vue'
import { brands } from '../../demos/logo-cloud/brands'
import { columns, legal, social } from '../../demos/site-footer/site'
import { items } from '../../demos/site-header/items'
import { quotes } from '../../demos/testimonials/people'

// An editorial landing page: paper, a serif for the headlines, square corners and one warm
// accent. It is the test of the landing blocks against a page that is not a SaaS template:
// every section is a block of the library with the page's own tokens.
definePageMeta({ bare: true })
useHead({ title: 'Editorial landing · @muz/ui' })

// Every colour is a pair, light and dark, so the dark band and the dark quotes are the same paper at night.
const paper = {
  'color-background': ['#f9f8f6', '#12110f'],
  'color-surface': ['#fffdf9', '#1a1815'],
  'color-surface-container-low': ['#f4f1ea', '#1d1b17'],
  'color-surface-container': ['#efebe2', '#22201b'],
  'color-surface-container-high': ['#e7e2d6', '#2b2822'],
  'color-on-surface': ['#111111', '#f7f3ea'],
  'color-on-surface-variant': ['#4e4e4b', '#b5b0a4'],
  'color-outline-variant': ['#d8d2c4', '#33312b'],
  'color-primary': ['#111111', '#f7f3ea'],
  'color-on-primary': ['#f9f8f6', '#12110f'],
  'color-tertiary': ['#b0612d', '#e5b064'],
  'color-on-tertiary': ['#ffffff', '#1c1206'],
  'color-tertiary-container': ['#ecc98a', '#5a3d16'],
  'color-on-tertiary-container': ['#2b1a08', '#f5e3c2'],
  'section-pad': '3.5rem',
  'font-display': '"Source Serif 4", "Iowan Old Style", "Palatino Linotype", Georgia, serif',
} as const

const email = ref('')

const models: FeatureItem[] = [
  {
    icon: 'travel_explore',
    title: 'Market intelligence',
    description: 'Acme reads the whole demand in your category: searches a month and purchases a month for every term that matters.',
    link: { label: 'Learn more about market intelligence', href: '#market' },
  },
  {
    icon: 'calculate',
    title: 'Value calculation',
    description: 'A model works out what each click is worth to you, from margin, repeat purchases and stock.',
    link: { label: 'Learn more about value calculation', href: '#value' },
  },
  {
    icon: 'bolt',
    title: 'Autonomous execution',
    description: 'Bids, budgets and targets are set every hour against the value, not against a rule somebody wrote last year.',
    link: { label: 'Learn more about execution', href: '#execution' },
  },
  {
    icon: 'description',
    title: 'Superhuman reporting',
    description: 'Every number in a report comes with the evidence behind it, ready for the people who ask why.',
    link: { label: 'Learn more about reporting', href: '#reporting' },
  },
]

const beyond: FeatureItem[] = [
  { title: 'Listing optimization', description: 'Titles, bullets and images tested and rewritten to lift conversion rate.', colSpan: 3 },
  { title: 'Lifetime value', description: 'Repeat purchases measured for every product, so each click is priced for the customer, not the first order.', colSpan: 3 },
  { title: 'Inventory', colSpan: 2, description: 'Stock tracked against the spend plan, so ads ease off before you run out, not after.' },
  { title: 'Deals', colSpan: 2, description: 'Launch days, lightning deals and coupons planned ahead, with the ad budget built around them.' },
  { title: 'Competitive research', colSpan: 2, description: 'The brands bidding on your search terms, and how visible each one is, week by week.' },
]

const channels: FeatureItem[] = [
  {
    icon: 'search',
    title: 'Search ads',
    label: 'Live',
    description: 'Every term valued against margin and stock, every hour.',
  },
  {
    icon: 'forum',
    title: 'Social ads',
    label: 'Beta',
    description: 'Creative and audiences tested against the same value model.',
  },
  {
    icon: 'storefront',
    title: 'Retail media',
    label: 'Coming soon',
    description: 'Shelf placement and sponsored listings across retailers.',
  },
]

const teams = [
  {
    title: 'Your Deployment Strategist',
    where: 'In your shared channel',
    people: ['Ada Lovelace'],
    icon: 'change_history',
    plan: 'Acme Ads',
    description: 'One person who knows your account, your goals and your products.',
    rows: [
      { label: 'Before launch', value: 'Agrees your goals with you: growth, cost or profit, in your own numbers.' },
      { label: 'Regularly', value: 'Meets with you, sends your performance report, and explains every decision.' },
      { label: 'Big events', value: 'Plans launch days, promotions, deals and new products.' },
      { label: 'Day to day', value: 'Answers in your shared channel and keeps your listings optimized.' },
    ],
    action: 'See your untapped revenue',
    accent: true,
  },
  {
    title: 'Your dedicated Deployments team',
    where: 'Engineers, researchers and strategists for your portfolio',
    people: [
      'Grace Hopper',
      'Alan Turing',
      'Linus Berg',
      'Mary Jackson',
    ],
    icon: 'apartment',
    plan: 'Acme Enterprise',
    description: 'A team assigned to your company, working across every brand and marketplace you sell in.',
    rows: [
      { label: 'Embedded', value: 'Works inside your marketing and data teams, across every brand.' },
      { label: 'Phased', value: 'Rolls out from forecast to autonomy, at the pace your leadership signs off.' },
      { label: 'Accountable', value: 'Brings leadership-ready reports with the evidence behind every number.' },
      { label: 'In control', value: 'You approve every change or set the guardrails, after a security review.' },
    ],
    action: 'Talk to leadership',
    accent: false,
  },
]

const stories: TestimonialItem[] = quotes.slice(0, 4).map(quote => ({
  ...quote,
  featured: true,
  rating: undefined,
  metric: undefined,
}))
</script>

<template>
  <MProvider shape="sharp" :tokens="paper">
    <MLandingFrame look="lined" color="tertiary" width="73rem" mark="diamond" edge="dots">
      <MSiteHeader :items="items" brand="Acme" logo="deployed_code" layout="start" size="sm">
        <template #actions>
          <MButton variant="text" size="sm" href="#login">
            Log in
          </MButton>
          <MButton size="sm" href="#start">
            Get started
          </MButton>
        </template>
      </MSiteHeader>

      <MHero
        layout="split"
        size="md"
        pad="sm"
        :media-frame="false"
        title="The frontier operating system for marketers"
        description="Grow revenue across every marketplace with a platform that understands your profits, acquisition costs and total market in all channels. Built for the marketers of tomorrow."
      >
        <template #form>
          <form class="flex" @submit.prevent>
            <MTextField v-model="email" type="email" aria-label="Work email" placeholder="What's your work email?" class="grow" />
            <MButton type="submit">
              Get your demo
            </MButton>
          </form>
        </template>
        <template #media>
          <EditorialCurve class="w-full" />
        </template>
        <template #logos>
          <MLogoCloud :items="brands.slice(0, 6)" label="Trusted by the marketers of tomorrow" bordered />
        </template>
      </MHero>

      <MLandingSection divider="none">
        <MFeatureGrid layout="showcase" :items="models">
          <template #header>
            <MSectionHeader title="Custom models to grow your brand differently." description="Acme solves advertising as a math problem, modeling every possible factor.">
              <template #actions>
                <MButton trailing-icon="arrow_right">
                  Learn more
                </MButton>
              </template>
            </MSectionHeader>
          </template>
          <template #media="{ index }">
            <EditorialPanel :index="index" />
          </template>
        </MFeatureGrid>
      </MLandingSection>

      <MLandingSection>
        <MSectionHeader title="The work is autonomous. The responsibility is not." highlight="The responsibility is not." description="Our models set bids, budgets and targets. A human at Acme always owns and oversees inputs and outcomes." :ui="{ highlight: 'block italic' }" />
        <div class="mt-8 grid gap-5 @3xl/section:grid-cols-2">
          <MCard v-for="team in teams" :key="team.title" variant="outlined" class="bg-surface-container-low">
            <div class="flex items-center gap-4">
              <span class="flex -space-x-3">
                <MAvatar v-for="name in team.people" :key="name" :name="name" size="lg" variant="outlined" />
              </span>
              <div>
                <h3 class="font-(family-name:--mz-font-display) text-xl/6">
                  {{ team.title }}
                </h3>
                <p class="text-xs text-on-surface-variant">
                  {{ team.where }}
                </p>
              </div>
            </div>
            <p class="mt-5 flex items-center gap-2 font-(family-name:--mz-font-display) text-base italic">
              <MIcon :name="team.icon" />{{ team.plan }}
            </p>
            <p class="mt-2 text-sm/6 text-on-surface-variant">
              {{ team.description }}
            </p>
            <MDescriptionList :items="team.rows" divided :label-width="112" size="sm" class="mt-4" />
            <MButton :color="team.accent ? 'tertiary' : undefined" :variant="team.accent ? 'tonal' : 'filled'" trailing-icon="arrow_right" class="mt-6">
              {{ team.action }}
            </MButton>
          </MCard>
        </div>
      </MLandingSection>

      <MLandingSection divider="none">
        <MFeatureGrid layout="bento" :columns="6" :items="beyond" media-placement="between" item-size="lg" bordered>
          <template #header>
            <MSectionHeader title="Beyond advertising, so your store runs itself." />
          </template>
          <template #media="{ index }">
            <EditorialPanel v-if="index < 2" :index="index + 4" />
          </template>
        </MFeatureGrid>
      </MLandingSection>

      <MLandingSection divider="none">
        <MTestimonials layout="carousel" :items="stories">
          <template #header>
            <MSectionHeader title="Trusted by the brands of tomorrow." />
          </template>
          <template #media="{ item }">
            <EditorialPortrait :name="item.name" />
          </template>
        </MTestimonials>
        <MLogoCloud layout="grid" :columns="6" :items="brands.slice(0, 11)" bordered class="mt-6">
          <template #after>
            <div class="flex flex-col items-start justify-center gap-1">
              <span class="font-(family-name:--mz-font-display) text-xl">Your brand, next.</span>
              <a href="#start" class="text-sm text-tone underline-offset-4 hover:underline">Get started →</a>
            </div>
          </template>
        </MLogoCloud>
      </MLandingSection>

      <MLandingSection divider="none">
        <MSectionHeader title="Beyond one marketplace" description="Every channel works in tandem. The same models run search, social and retail media, so a brand sees all of its spend in one place." />
        <MFeatureGrid layout="grid" :columns="3" :items="channels" item-size="lg" bordered class="mt-8" />
      </MLandingSection>

      <MLandingSection band scheme="dark" pad="lg">
        <MCta look="contrast" layout="split" title="Tomorrow's brands grow differently today." input placeholder="What's your work email?" :actions="[{ label: 'Get your demo' }]" note="Not ready for a demo? Learn more about Acme">
          <template #pattern>
            <MShader preset="halftone" class="absolute inset-y-0 right-0 w-2/5 [mask-image:linear-gradient(to_right,transparent,black_70%)]" />
          </template>
        </MCta>
      </MLandingSection>

      <MLandingSection>
        <MLogoCloud :items="brands.slice(0, 5)" label="Backed by" bordered />
      </MLandingSection>

      <MSiteFooter look="contrast" brand="Acme" :columns="columns" :social="social" :legal="legal" />
    </MLandingFrame>
  </MProvider>
</template>
