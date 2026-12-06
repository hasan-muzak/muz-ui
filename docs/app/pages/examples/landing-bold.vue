<script setup lang="ts">
import type { LandingLook, StatItem, TestimonialItem } from '@muz/ui'
import { brands } from '../../demos/logo-cloud/brands'
import { plans } from '../../demos/pricing/data'
import { acmeLogo, columns, legal, social } from '../../demos/site-footer/site'
import { items } from '../../demos/site-header/items'

// A bold, editorial landing page: contrast look, a serif display face, a dark hero with a
// shader and a dark closing band. `?look=` shows the same page in another look.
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
  : 'contrast')
const period = ref('year')

const stats: StatItem[] = [
  {
    value: '12',
    unit: 'ms',
    label: 'Median answer',
    description: 'From the region nearest the caller.',
  },
  { value: '40', label: 'Regions', description: 'Chosen for you, per request.' },
  { value: '0', label: 'Servers', description: 'Nothing to keep up to date.' },
  {
    value: '3',
    unit: 'min',
    label: 'To the first request',
    description: 'From sign-up, with the CLI.',
  },
]
const steps = [
  { title: 'Bring a model', text: 'Upload weights or pick one from the catalogue. Acme packs it for every region.' },
  { title: 'Call one address', text: 'One endpoint answers from the region nearest the caller, with the same key everywhere.' },
  { title: 'Watch it work', text: 'Latency, cost and errors per region, as they happen, with alerts you set in a sentence.' },
]
const quote: TestimonialItem[] = [
  {
    quote: 'We moved our assistant to Acme Edge on a Friday and our users in Asia noticed on Saturday.',
    name: 'Grace Hopper',
    role: 'Platform lead',
    company: 'Example Labs',
    metric: { value: '4x', label: 'faster answers in Asia' },
  },
]
</script>

<template>
  <MLandingFrame :look="look" color="tertiary" class="[--mz-font-display:ui-serif,Georgia,Cambria,serif]">
    <MSiteHeader :items="items" brand="Acme Edge" logo="deployed_code">
      <template #actions>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/landing-frame">
          Docs
        </MButton>
        <MButton size="sm" href="#start">
          Start building
        </MButton>
      </template>
    </MSiteHeader>

    <MHero
      layout="start"
      size="xl"
      shader="aurora"
      scheme="dark"
      announcement="New: inference in 40 regions"
      announcement-href="#news"
      title="Inference close to every user"
      highlight="every user"
      description="Acme Edge runs your models in the region nearest each request. One address, one key, no servers."
    >
      <template #actions>
        <MButton icon="bolt">
          Start building
        </MButton>
        <MButton variant="outlined">
          Read the guide
        </MButton>
      </template>
      <template #logos>
        <MLogoCloud label="Running in production at" :items="brands.slice(0, 6)" />
      </template>
    </MHero>

    <!-- `band`: in contrast these are dark bands across the window, as the hero is. -->
    <MLandingSection flush band pad="sm">
      <MStats :items="stats" />
    </MLandingSection>

    <MLandingSection>
      <MSectionHeader
        eyebrow="How it works"
        title="Three steps, and no fourth"
        highlight="no fourth"
        description="Nothing to provision, nothing to scale. Requests find the model; the model finds the hardware."
        layout="split"
        size="lg"
      />
    </MLandingSection>

    <!-- The section's own grid of cells. -->
    <MLandingSection :columns="3">
      <div v-for="(step, i) in steps" :key="step.title" class="flex flex-col gap-3">
        <span class="font-mono text-xs text-tone">0{{ i + 1 }}</span>
        <h3 class="font-(family-name:--mz-font-display) text-2xl">
          {{ step.title }}
        </h3>
        <p class="text-sm/6 text-on-surface-variant">
          {{ step.text }}
        </p>
      </div>
    </MLandingSection>

    <MLandingSection flush band>
      <MTestimonials layout="single" :items="quote" />
    </MLandingSection>

    <MLandingSection flush>
      <MPricingPlans v-model:period="period" :plans="plans" />
    </MLandingSection>

    <!-- The shader is the band's background, across the window. -->
    <MLandingSection id="start" pad="sm" band background-span="full">
      <template #background>
        <MShader preset="lines" class="absolute inset-0" />
      </template>
      <MCta
        title="Put a model next to every user"
        description="The first million tokens each month are on us."
        pattern="none"
        :actions="[
          { label: 'Start building', href: '#start', trailingIcon: 'arrow_forward' },
          { label: 'Talk to us', href: '#start' },
        ]"
      />
    </MLandingSection>

    <MLandingSection pad="none" band>
      <MSiteFooter
        brand="Acme Edge"
        :logo="acmeLogo"
        description="Inference in every region, from one address."
        :columns="columns"
        :social="social"
        copyright="© 2026 Acme, Inc."
        :legal="legal"
      />
    </MLandingSection>

    <!-- Only for this page: the looks to compare. -->
    <nav class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-outline-variant bg-surface p-1 shadow-elevation-2" aria-label="Looks">
      <MButton v-for="name in looks" :key="name" :to="`/examples/landing-bold?look=${name}`" :variant="name === look ? 'tonal' : 'text'" size="sm" radius="full">
        {{ name }}
      </MButton>
    </nav>
  </MLandingFrame>
</template>
