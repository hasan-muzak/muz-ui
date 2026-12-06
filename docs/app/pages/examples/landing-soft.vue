<script setup lang="ts">
import type { FeatureItem, LandingLook } from '@muz/ui'
import { brands } from '../../demos/logo-cloud/brands'
import { faq, plans } from '../../demos/pricing/data'
import { acmeLogo, columns, legal, social } from '../../demos/site-footer/site'
import { quotes } from '../../demos/testimonials/people'

// A friendly landing page: soft look, a split hero over a mesh shader that follows the
// pointer, tinted cards. `?look=` shows the same page in another look.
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
  : 'soft')
const email = ref('')
const period = ref('month')

const nav = [
  { label: 'Features', value: 'features', href: '#features' },
  { label: 'Customers', value: 'customers', href: '#customers' },
  { label: 'Pricing', value: 'pricing', href: '#pricing' },
]
const features: FeatureItem[] = [
  { icon: 'calendar_month', title: 'Plans that move', description: 'Drag a task to another day and everything after it follows.' },
  { icon: 'forum', title: 'Talk where you work', description: 'Comments sit next to the task, not in another app.' },
  { icon: 'notifications_off', title: 'Quiet by default', description: 'One summary a day, and a ping only when someone waits on you.' },
  { icon: 'lock', title: 'Yours to keep', description: 'Export everything, any time, in files any app can open.' },
  { icon: 'devices', title: 'On every screen', description: 'The same board on a phone, a tablet and the desktop, offline too.' },
  { icon: 'groups', title: 'Made for small teams', description: 'Free up to five people, with nothing held back.' },
]
</script>

<template>
  <MLandingFrame :look="look" color="info">
    <MSiteHeader :items="nav" brand="Acme Tasks" logo="potted_plant" layout="pill">
      <template #actions>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/landing-frame">
          Docs
        </MButton>
        <MButton size="sm" href="#start">
          Get started
        </MButton>
      </template>
    </MSiteHeader>

    <!-- The site header draws the line under itself. -->
    <MHero
      divider="none"
      layout="split"
      shader="mesh"
      :shader-props="{ pointer: true }"
      announcement="Acme Tasks for teams is free"
      announcement-href="#news"
      title="Plan the week, not the meetings"
      description="Acme Tasks keeps a small team's work on one calm board, so the week has room for the work itself."
    >
      <template #form>
        <form class="flex w-full max-w-md gap-2" @submit.prevent>
          <MTextField v-model="email" type="email" placeholder="ada@example.com" aria-label="Email" leading-icon="mail" class="grow" />
          <MButton type="submit">
            Get started
          </MButton>
        </form>
      </template>
      <template #media>
        <DocsLandingScreen />
      </template>
    </MHero>

    <MLandingSection pad="sm">
      <MLogoCloud label="Teams that plan with Acme" :items="brands" marquee />
    </MLandingSection>

    <MLandingSection id="features" flush>
      <MFeatureGrid :items="features" title="Calm tools for busy weeks" description="Everything a team of two to twenty needs, and nothing it has to learn twice." centered />
    </MLandingSection>

    <MLandingSection id="customers" flush>
      <MTestimonials layout="marquee" :items="quotes" title="Teams that found their week again" />
    </MLandingSection>

    <MLandingSection id="pricing" flush>
      <MPricingPlans v-model:period="period" :plans="plans" />
    </MLandingSection>

    <MLandingSection>
      <MFaq layout="stack" title="Questions" :items="faq.slice(0, 4)" />
    </MLandingSection>

    <MLandingSection id="start" pad="sm">
      <MCta
        title="Try a calmer week"
        description="Free for up to five people. Ada Lovelace's team set up in four minutes."
        :actions="[{ label: 'Get started', href: '#start' }, { label: 'See a demo', href: '#start' }]"
      />
    </MLandingSection>

    <MLandingSection pad="none" divider="top">
      <MSiteFooter
        brand="Acme Tasks"
        :logo="acmeLogo"
        description="Calm planning for small teams."
        :columns="columns"
        :social="social"
        copyright="© 2026 Acme, Inc."
        :legal="legal"
      />
    </MLandingSection>

    <!-- Only for this page: the looks to compare. -->
    <nav class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-outline-variant bg-surface p-1 shadow-elevation-2" aria-label="Looks">
      <MButton v-for="name in looks" :key="name" :to="`/examples/landing-soft?look=${name}`" :variant="name === look ? 'tonal' : 'text'" size="sm" radius="full">
        {{ name }}
      </MButton>
    </nav>
  </MLandingFrame>
</template>
