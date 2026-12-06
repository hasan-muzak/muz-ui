<script setup lang="ts">
import type { LandingLook } from '@muz/ui'
import { faq, meters, plans, sections } from '../../demos/pricing/data'
import { acmeLogo, legal, social } from '../../demos/site-footer/site'
import { items } from '../../demos/site-header/items'

// A whole pricing page made of the landing blocks, without the docs around it. `?look=` shows
// it in each look; the frame passes the look and its tone to every block.
definePageMeta({ bare: true })

const LOOKS: LandingLook[] = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
]
const route = useRoute()
const look = computed<LandingLook>(() => LOOKS.includes(route.query.look as LandingLook)
  ? route.query.look as LandingLook
  : 'lined')
const period = ref('year')

/**
 * Where the table's header and the calculator's summary stick: under the site header, which is
 * a 3.5rem bar on the page's edge, or a box 0.75rem below it in cards and soft.
 */
const STICKY: Record<LandingLook, string> = {
  lined: '[--mz-pricing-sticky-top:3.5rem]',
  plain: '[--mz-pricing-sticky-top:3.5rem]',
  cards: '[--mz-pricing-sticky-top:4.75rem]',
  contrast: '[--mz-pricing-sticky-top:3.5rem]',
  soft: '[--mz-pricing-sticky-top:4.75rem]',
}
const SUMMARY_STICKY: Record<LandingLook, string> = {
  lined: '[--mz-pricing-sticky-top:5rem]',
  plain: '[--mz-pricing-sticky-top:5rem]',
  cards: '[--mz-pricing-sticky-top:6.25rem]',
  contrast: '[--mz-pricing-sticky-top:5rem]',
  soft: '[--mz-pricing-sticky-top:6.25rem]',
}
</script>

<template>
  <MLandingFrame :look="look" :class="STICKY[look]">
    <MSiteHeader :items="items" brand="Acme" logo="deployed_code">
      <template #actions>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/pricing-plans">
          Docs
        </MButton>
        <MButton size="sm" href="#plans">
          Start for free
        </MButton>
      </template>
      <template #narrow-actions>
        <MButton size="sm" href="#plans">
          Start
        </MButton>
      </template>
    </MSiteHeader>

    <MLandingSection pad="sm">
      <MSectionHeader
        :level="1"
        size="lg"
        align="center"
        eyebrow="Pricing"
        title="Pricing that grows with you"
        description="Start free, pay for what you use, and talk to us when you need more. Every plan has every region and no limits on builds."
      />
    </MLandingSection>

    <MLandingSection id="plans" flush pad="sm" divider="none">
      <MPricingPlans v-model:period="period" :plans="plans">
        <template #footer>
          <span>Students and nonprofits get half off Pro for a year.</span>
          <MButton variant="text" size="sm" trailing-icon="arrow_forward" href="#discount">
            Apply
          </MButton>
        </template>
      </MPricingPlans>
    </MLandingSection>

    <!-- A heading and its block in one section, so the space between them is the header's own. -->
    <MLandingSection>
      <div class="flex flex-col gap-10">
        <MSectionHeader title="Estimate your bill" description="Move the sliders to your use; the total follows." />
        <MPricingCalculator :fields="meters" :base="24" yearly :class="SUMMARY_STICKY[look]">
          <template #actions>
            <MButton block href="#plans">
              Start with Pro
            </MButton>
          </template>
        </MPricingCalculator>
      </div>
    </MLandingSection>

    <MLandingSection id="compare">
      <div class="flex flex-col gap-10">
        <MSectionHeader title="Compare every feature" />
        <MPricingTable :period="period" :plans="plans" :sections="sections" :class="look === 'cards' ? '[--mz-card-bg:var(--mz-color-surface)]' : ''" />
      </div>
    </MLandingSection>

    <MLandingSection>
      <MFaq title="Frequently asked questions" description="Everything about plans, billing and limits." :items="faq" structured-data>
        <template #aside>
          <MButton variant="outlined" href="#support">
            Ask us
          </MButton>
        </template>
      </MFaq>
    </MLandingSection>

    <MLandingSection pad="none">
      <MSiteFooter
        layout="simple"
        brand="Acme"
        :logo="acmeLogo"
        :social="social"
        copyright="© 2026 Acme, Inc."
        :legal="legal"
      />
    </MLandingSection>

    <!-- Only for this page: the looks to compare. -->
    <nav class="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 gap-1 rounded-full border border-outline-variant bg-surface p-1 shadow-elevation-2" aria-label="Looks">
      <MButton v-for="name in LOOKS" :key="name" :to="{ query: { look: name } }" :variant="name === look ? 'tonal' : 'text'" size="sm" radius="full" :aria-current="name === look ? 'page' : undefined">
        {{ name }}
      </MButton>
    </nav>
  </MLandingFrame>
</template>
