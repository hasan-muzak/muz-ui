<script setup lang="ts">
import type { LandingLook } from '@muz/ui'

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

const features = [
  { icon: 'calendar_month', title: 'Plans that move', text: 'Drag a task to another day and everything after it follows.' },
  { icon: 'forum', title: 'Talk where you work', text: 'Comments sit next to the task, not in another app.' },
  { icon: 'notifications_off', title: 'Quiet by default', text: 'One summary a day, and a ping only when someone waits on you.' },
  { icon: 'lock', title: 'Yours to keep', text: 'Export everything, any time, in files any app can open.' },
  { icon: 'devices', title: 'On every screen', text: 'The same board on a phone, a tablet and the desktop, offline too.' },
  { icon: 'groups', title: 'Made for small teams', text: 'Free up to five people, with nothing held back.' },
]
</script>

<template>
  <MLandingFrame :look="look" color="info">
    <!-- B: site header -->
    <MLandingSection bare pad="none">
      <div class="flex flex-wrap items-center gap-x-6 gap-y-2 py-4">
        <span class="flex items-center gap-2 text-sm font-medium">
          <MIcon name="potted_plant" class="text-tone" />
          Acme Tasks
        </span>
        <span class="me-auto font-mono text-[0.6875rem] text-muted">B: site header</span>
        <nav class="flex flex-wrap gap-1" aria-label="Looks">
          <MButton v-for="name in looks" :key="name" :to="`/examples/landing-soft?look=${name}`" :variant="name === look ? 'tonal' : 'text'" size="sm">
            {{ name }}
          </MButton>
        </nav>
        <MButton variant="text" size="sm" icon="arrow_back" to="/components/landing-frame">
          Docs
        </MButton>
      </div>
    </MLandingSection>

    <MHero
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

    <!-- D: logo cloud -->
    <MLandingSection pad="sm">
      <DocsLandingSlot label="D: logo cloud" />
    </MLandingSection>

    <MLandingSection pad="sm">
      <MSectionHeader
        eyebrow="Why teams switch"
        title="Calm tools for busy weeks"
        description="Everything a team of two to twenty needs, and nothing it has to learn twice."
        align="center"
      />
    </MLandingSection>

    <!-- D: feature grid -->
    <MLandingSection :columns="3" pad="sm">
      <div v-for="feature in features" :key="feature.title" class="flex flex-col gap-3">
        <span class="grid size-10 place-items-center rounded-full bg-surface text-tone">
          <MIcon :name="feature.icon" />
        </span>
        <h3 class="text-base font-medium">
          {{ feature.title }}
        </h3>
        <p class="text-sm/6 text-on-surface-variant">
          {{ feature.text }}
        </p>
      </div>
    </MLandingSection>

    <!-- D: testimonials -->
    <MLandingSection pad="md">
      <DocsLandingSlot label="D: testimonials" />
    </MLandingSection>

    <!-- C: pricing -->
    <MLandingSection>
      <MSectionHeader eyebrow="Pricing" title="Free for small teams" align="center" />
      <DocsLandingSlot label="C: pricing" class="mt-12" />
    </MLandingSection>

    <!-- D: CTA -->
    <MLandingSection pad="md" background="glow" background-span="full">
      <MSectionHeader title="Try a calmer week" description="Free for up to five people. Ada Lovelace's team set up in four minutes." align="center" size="lg">
        <template #actions>
          <MButton>Get started</MButton>
          <MButton variant="text">
            See a demo
          </MButton>
        </template>
      </MSectionHeader>
    </MLandingSection>

    <!-- D: footer -->
    <MLandingSection pad="sm" divider="top">
      <DocsLandingSlot label="D: footer" />
    </MLandingSection>
  </MLandingFrame>
</template>
