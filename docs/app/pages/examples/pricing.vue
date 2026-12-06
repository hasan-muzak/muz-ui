<script setup lang="ts">
import type { PricingPlansProps } from '@muz/ui'
import { faq, meters, plans, sections } from '../../demos/pricing/data'

// A whole page, without the docs around it.
definePageMeta({ bare: true })

type Look = NonNullable<PricingPlansProps['look']>
const LOOKS: Look[] = [
  'lined',
  'plain',
  'cards',
  'contrast',
  'soft',
]
const route = useRoute()
const look = computed<Look>(() => LOOKS.includes(route.query.look as Look)
  ? route.query.look as Look
  : 'lined')
const period = ref('year')
/** Soft is a tint of the accent; the default accent of this palette is black, so it gets a colour of its own here. */
const color = computed(() => look.value === 'soft'
  ? 'tertiary'
  : 'primary')

/** What the page stands on. The landing frame will own this; here the page does it itself. */
const ground = computed(() => look.value === 'cards'
  ? 'bg-surface-container-low'
  : 'bg-background')
const band = computed(() => look.value === 'lined'
  ? 'border-x border-(--mz-frame-line,var(--mz-color-outline-variant))'
  : '')
</script>

<template>
  <div class="min-h-dvh text-on-surface" :class="ground">
    <header class="mx-auto flex max-w-(--mz-page-width,75rem) items-center justify-between gap-4 px-(--mz-page-gutter,1.5rem) py-4">
      <span class="flex items-center gap-2 text-sm font-medium">
        <MIcon name="deployed_code" class="[--mz-icon-size:1.25rem]" />
        Acme
      </span>
      <nav class="flex flex-wrap items-center gap-1" aria-label="Looks">
        <MButton
          v-for="item in LOOKS"
          :key="item"
          size="sm"
          :variant="item === look ? 'tonal' : 'text'"
          :to="{ query: { look: item } }"
          :aria-current="item === look ? 'page' : undefined"
        >
          {{ item }}
        </MButton>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/pricing-plans">
          Docs
        </MButton>
      </nav>
    </header>

    <main class="mx-auto flex max-w-(--mz-page-width,75rem) flex-col" :class="band">
      <section class="flex flex-col items-center gap-4 px-(--mz-page-gutter,1.5rem) pt-16 pb-12 text-center">
        <h1 class="font-[family-name:var(--mz-font-display,var(--font-sans))] text-5xl font-medium tracking-tight text-balance">
          Pricing that grows with you
        </h1>
        <p class="max-w-xl text-sm text-on-surface-variant">
          Start free, pay for what you use, and talk to us when you need more. Every plan has every region and no limits on builds.
        </p>
      </section>

      <MPricingPlans v-model:period="period" :color="color" :look="look" :plans="plans" :class="look === 'lined' ? '' : 'px-(--mz-page-gutter,1.5rem)'">
        <template #footer>
          <span>Students and nonprofits get half off Pro for a year.</span>
          <MButton variant="text" size="sm" trailing-icon="arrow_forward" href="#discount">
            Apply
          </MButton>
        </template>
      </MPricingPlans>

      <section class="flex flex-col gap-8 px-(--mz-page-gutter,1.5rem) pt-24">
        <h2 class="font-[family-name:var(--mz-font-display,var(--font-sans))] text-3xl font-medium tracking-tight">
          Estimate your bill
        </h2>
        <MPricingCalculator :color="color" :look="look" :fields="meters" :base="24" yearly class="[--mz-pricing-sticky-top:1.5rem]">
          <template #actions>
            <MButton block to="#pro">
              Start with Pro
            </MButton>
          </template>
        </MPricingCalculator>
      </section>

      <section class="flex flex-col gap-8 px-(--mz-page-gutter,1.5rem) pt-24">
        <h2 id="compare" class="font-[family-name:var(--mz-font-display,var(--font-sans))] text-3xl font-medium tracking-tight">
          Compare every feature
        </h2>
        <MPricingTable :color="color" :period="period" :look="look" :plans="plans" :sections="sections" :class="look === 'cards' ? '[--mz-card-bg:var(--mz-color-surface)]' : ''" />
      </section>

      <section class="px-(--mz-page-gutter,1.5rem) py-24">
        <MFaq :color="color" :look="look" title="Frequently asked questions" description="Everything about plans, billing and limits." :items="faq" structured-data>
          <template #aside>
            <MButton variant="outlined" to="#support">
              Ask us
            </MButton>
          </template>
        </MFaq>
      </section>
    </main>

    <footer class="mx-auto max-w-(--mz-page-width,75rem) px-(--mz-page-gutter,1.5rem) py-8 text-xs text-on-surface-variant">
      © 2026 Acme, Inc.
    </footer>
  </div>
</template>
