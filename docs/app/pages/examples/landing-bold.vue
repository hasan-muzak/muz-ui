<script setup lang="ts">
import type { LandingLook } from '@muz/ui'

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

const stats = [
  { value: '12 ms', label: 'median answer from the nearest region' },
  { value: '40', label: 'regions, chosen for you' },
  { value: '0', label: 'servers to keep up to date' },
  { value: '3 min', label: 'from sign-up to the first request' },
]
const steps = [
  { title: 'Bring a model', text: 'Upload weights or pick one from the catalogue. Acme packs it for every region.' },
  { title: 'Call one address', text: 'One endpoint answers from the region nearest the caller, with the same key everywhere.' },
  { title: 'Watch it work', text: 'Latency, cost and errors per region, as they happen, with alerts you set in a sentence.' },
]
</script>

<template>
  <MLandingFrame :look="look" color="tertiary" class="[--mz-font-display:ui-serif,Georgia,Cambria,serif]">
    <!-- B: site header -->
    <MLandingSection bare pad="none">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
        <span class="flex items-center gap-2 font-(family-name:--mz-font-display) text-lg">
          <MIcon name="deployed_code" />
          Acme Edge
        </span>
        <span class="me-auto font-mono text-[0.6875rem] text-muted">B: site header</span>
        <nav class="flex flex-wrap gap-1" aria-label="Looks">
          <MButton v-for="name in looks" :key="name" :to="`/examples/landing-bold?look=${name}`" :variant="name === look ? 'tonal' : 'text'" size="sm">
            {{ name }}
          </MButton>
        </nav>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/landing-frame">
          Docs
        </MButton>
      </div>
    </MLandingSection>

    <MHero
      layout="start"
      size="xl"
      shader="aurora"
      scheme="dark"
      announcement="New: inference in 40 regions"
      announcement-href="#news"
      title="Inference close to every user"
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
        <DocsLandingSlot label="D: logo cloud" />
      </template>
    </MHero>

    <!-- D: stats -->
    <MLandingSection :columns="4" pad="none">
      <div v-for="stat in stats" :key="stat.value" class="flex flex-col gap-2 py-4">
        <span class="font-(family-name:--mz-font-display) text-5xl tracking-tight">{{ stat.value }}</span>
        <span class="text-sm text-on-surface-variant">{{ stat.label }}</span>
      </div>
    </MLandingSection>

    <MLandingSection>
      <MSectionHeader
        eyebrow="How it works"
        title="Three steps, and no fourth"
        description="Nothing to provision, nothing to scale. Requests find the model; the model finds the hardware."
        layout="split"
        size="lg"
      />
    </MLandingSection>

    <!-- D: feature grid -->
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

    <!-- D: testimonials -->
    <MLandingSection pad="lg">
      <figure class="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <blockquote class="font-(family-name:--mz-font-display) text-3xl/tight text-balance @3xl/section:text-4xl/tight">
          “We moved our assistant to Acme Edge on a Friday and our users in Asia noticed on Saturday.”
        </blockquote>
        <figcaption class="text-sm text-on-surface-variant">
          Grace Hopper, platform lead at Example Labs
        </figcaption>
      </figure>
    </MLandingSection>

    <!-- C: pricing -->
    <MLandingSection>
      <DocsLandingSlot label="C: pricing" />
    </MLandingSection>

    <!-- D: CTA -->
    <MLandingSection scheme="dark" pad="none" :background-span="look === 'lined' ? 'page' : 'full'">
      <template #background>
        <MShader preset="lines" class="absolute inset-0" />
      </template>
      <div class="py-(--mz-section-pad)">
        <MSectionHeader title="Put a model next to every user" align="center" size="lg">
          <template #actions>
            <MButton icon="bolt">
              Start building
            </MButton>
            <MButton variant="outlined">
              Talk to us
            </MButton>
          </template>
        </MSectionHeader>
      </div>
    </MLandingSection>

    <!-- D: footer -->
    <MLandingSection pad="sm" divider="both">
      <DocsLandingSlot label="D: footer" />
    </MLandingSection>
  </MLandingFrame>
</template>
