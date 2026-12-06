<script setup lang="ts">
import type { AccentFamily, ThemeName } from '@muz/ui'
import type { Part, SectionId } from '../../studio/state'
import { watchDebounced } from '@vueuse/core'
import EditorialCurve from '../../demos/landing-editorial/EditorialCurve.vue'
import EditorialPortrait from '../../demos/landing-editorial/EditorialPortrait.vue'
import { acmeMark, bento, brands, compare, cta, faq, footer, grid, meters, nav, plans, rows, stats, testimonials } from '../../studio/content'
import { bound, fieldsOf, FONT_CLASS, frameProps, fromQuery, generateStudioCode, HEADED, INHERITED, PAGE_FIELDS, pageTokens, PRESETS, presetState, SECTION_BY_ID, SECTIONS, toQuery } from '../../studio/state'
import StudioMedia from '../../studio/StudioMedia.vue'
import StudioProductShot from '../../studio/StudioProductShot.vue'

/**
 * The landing studio: a whole landing page of an invented product, made of the landing blocks,
 * with a panel that sets the page (look, colour, theme, scheme, font, width, marks), every
 * block's props (generated from their types, as in the playground), which blocks are shown and
 * in what order, and presets. The state is the query string, read through the route, so a link
 * shows the same page and the server renders it.
 */
definePageMeta({ bare: true })
useHead({ title: 'Landing studio · @muz/ui' })

const route = useRoute()
const router = useRouter()

const state = reactive(fromQuery(route.query))
const phone = ref(route.query.phone === '1')
const period = ref('year')
const expanded = ref<SectionId[]>([])

/** The controls of every part, worked out once: the metadata does not change. */
const FIELDS = Object.fromEntries(SECTIONS.map(section => [
  section.id,
  {
    block: fieldsOf(section.id, 'block'),
    heading: fieldsOf(section.id, 'heading'),
    section: fieldsOf(section.id, 'section'),
  },
])) as Record<SectionId, Record<Part, ReturnType<typeof fieldsOf>>>

// The query follows the state, a moment after the last change; `replace`, so Back leaves the studio.
const query = computed(() => toQuery(state, {
  phone: phone.value ? '1' : undefined,
}))
watchDebounced(query, (next) => {
  if (JSON.stringify(next) !== JSON.stringify(route.query))
    router.replace({ query: next, hash: route.hash })
}, { debounce: 250 })

const visible = computed(() => state.order.filter(id => !state.hidden.includes(id)))
const theme = computed(() => state.page.theme as ThemeName)
const scheme = computed(() => state.page.scheme as 'light' | 'dark')
const shape = computed(() => state.page.shape as 'rounded' | 'sharp')
const tokens = computed(() => pageTokens(state))
const code = computed(() => generateStudioCode(state))

/** A bento of six columns is two wide cells above three: the content's spans are for three columns. */
const bentoItems = computed(() => Number(state.props.bento.block.columns) > 4
  ? bento.slice(0, 5).map((item, index) => ({
      ...item,
      featured: false,
      rowSpan: undefined,
      colSpan: index < 2
        ? 3 as const
        : 2 as const,
    }))
  : bento)
/** One quote at a time is a dark panel with the person beside it. */
const spotlight = computed(() => state.props.testimonials.block.layout === 'carousel' && state.page.palette !== 'default')
const quoteItems = computed(() => spotlight.value
  ? testimonials.map(item => ({
      ...item,
      featured: true,
      rating: undefined,
      metric: undefined,
    }))
  : testimonials)
/** The main buttons are in the page's colour, as its headlines' accents are. */
const accent = computed(() => state.page.palette === 'paper'
  ? undefined
  : state.page.color as AccentFamily | undefined)

/** The preset the page is in, if nothing was changed since. */
const activePreset = computed(() => {
  const current = JSON.stringify(toQuery(state))
  return PRESETS.find(preset => JSON.stringify(toQuery(presetState(preset, state.page.theme))) === current)?.name
})

function applyPreset(name: string): void {
  const preset = PRESETS.find(candidate => candidate.name === name)!
  Object.assign(state, presetState(preset, state.page.theme))
}

function setPage(name: string, value: unknown): void {
  state.page[name] = value
}
function setProp(id: SectionId, part: Part, name: string, value: unknown): void {
  state.props[id][part][name] = value
}
function toggleShown(id: SectionId, shown: boolean): void {
  state.hidden = shown
    ? state.hidden.filter(other => other !== id)
    : [...state.hidden, id]
}
function toggleExpanded(id: SectionId): void {
  expanded.value = expanded.value.includes(id)
    ? expanded.value.filter(other => other !== id)
    : [...expanded.value, id]
}

/** The header stays first and the footer last; the rest move among themselves. */
function canMove(id: SectionId, by: -1 | 1): boolean {
  const index = state.order.indexOf(id)
  const target = state.order[index + by]
  return !SECTION_BY_ID[id].pinned && target !== undefined && !SECTION_BY_ID[target].pinned
}
function move(id: SectionId, by: -1 | 1): void {
  if (!canMove(id, by))
    return
  const order = [...state.order]
  const index = order.indexOf(id)
  order.splice(index, 1)
  order.splice(index + by, 0, id)
  state.order = order
}

/** The heading before a block is in the same band and scheme as the block. */
function sectionScheme(id: SectionId): 'light' | 'dark' | undefined {
  return state.props[id].section.scheme as 'light' | 'dark' | undefined
}

const SCHEMES = ['light', 'dark'] as const
const THEMES = ['material', 'normal'] as const
</script>

<template>
  <MProvider :theme="theme" :scheme="scheme" :shape="shape" :tokens="tokens">
    <DocsWorkbench v-model:phone="phone" title="Landing studio" panel-title="Studio" :code="code" code-lang="vue">
      <template #start>
        <MButton size="sm" variant="text" color="secondary" icon="arrow_back" to="/components/landing-frame" aria-label="Back to the docs" title="Back to the docs" />
        <span class="truncate px-1 text-label-lg">Landing studio</span>
      </template>
      <template #settings>
        <DocsSegmented :model-value="theme" label="Theme" :options="THEMES" @update:model-value="setPage('theme', $event)" />
        <DocsSegmented :model-value="scheme" label="Colour scheme" :options="SCHEMES" @update:model-value="setPage('scheme', $event)" />
      </template>
      <template #panel-actions>
        <MButton size="sm" variant="text" color="secondary" icon="restart_alt" aria-label="Start again from the first preset" title="Start again from the first preset" @click="applyPreset(PRESETS[0]!.name)" />
      </template>

      <template #panel>
        <div class="flex flex-col gap-5 p-3">
          <section aria-labelledby="studio-presets" class="flex flex-col gap-2">
            <h2 id="studio-presets" class="text-label-lg">
              Presets
            </h2>
            <div class="flex flex-col gap-1">
              <button
                v-for="preset in PRESETS"
                :key="preset.name"
                type="button"
                :aria-pressed="activePreset === preset.name"
                class="flex flex-col items-start gap-0.5 rounded-md border border-outline-variant px-2.5 py-1.5 text-left outline-primary hover:bg-row-hover focus-visible:outline-2 aria-pressed:border-primary aria-pressed:bg-row-selected"
                @click="applyPreset(preset.name)"
              >
                <span class="font-medium">{{ preset.name }}</span>
                <span class="text-on-surface-variant">{{ preset.description }}</span>
              </button>
            </div>
          </section>

          <section aria-labelledby="studio-page" class="flex flex-col gap-3">
            <h2 id="studio-page" class="text-label-lg">
              Page
            </h2>
            <DocsPropControls :fields="PAGE_FIELDS" :values="state.page" @update="setPage" />
          </section>

          <section aria-labelledby="studio-sections" class="flex flex-col gap-2">
            <h2 id="studio-sections" class="text-label-lg">
              Blocks
            </h2>
            <div v-for="id in state.order" :key="id" class="rounded-md border border-outline-variant bg-surface" :class="state.hidden.includes(id) ? 'opacity-60' : ''">
              <div class="flex items-center gap-0.5 p-1">
                <button
                  type="button"
                  :aria-expanded="expanded.includes(id)"
                  :aria-controls="`studio-block-${id}`"
                  class="flex min-w-0 grow items-center gap-1.5 rounded-sm px-1.5 py-1 text-left outline-primary hover:bg-row-hover focus-visible:outline-2"
                  @click="toggleExpanded(id)"
                >
                  <MIcon :name="expanded.includes(id) ? 'expand_more' : 'chevron_right'" class="text-on-surface-variant" />
                  <MIcon :name="SECTION_BY_ID[id].icon" class="text-on-surface-variant" />
                  <span class="truncate font-medium">{{ SECTION_BY_ID[id].label }}</span>
                </button>
                <MSwitch
                  size="sm"
                  :model-value="!state.hidden.includes(id)"
                  :aria-label="`Show ${SECTION_BY_ID[id].label}`"
                  :title="state.hidden.includes(id) ? 'Hidden' : 'Shown'"
                  @update:model-value="toggleShown(id, !!$event)"
                />
                <MButton size="sm" variant="text" color="secondary" icon="arrow_upward" :disabled="!canMove(id, -1)" :aria-label="`Move ${SECTION_BY_ID[id].label} up`" @click="move(id, -1)" />
                <MButton size="sm" variant="text" color="secondary" icon="arrow_downward" :disabled="!canMove(id, 1)" :aria-label="`Move ${SECTION_BY_ID[id].label} down`" @click="move(id, 1)" />
              </div>
              <div v-if="expanded.includes(id)" :id="`studio-block-${id}`" class="flex flex-col gap-3 border-t border-outline-variant px-2.5 py-3">
                <span class="font-mono text-label-md text-on-surface-variant">{{ SECTION_BY_ID[id].component }}</span>
                <DocsPropControls :fields="FIELDS[id].block" :values="state.props[id].block" :inherit="INHERITED" @update="(name, value) => setProp(id, 'block', name, value)" />
                <template v-if="SECTION_BY_ID[id].heading">
                  <span class="mt-2 font-mono text-label-md text-on-surface-variant">MSectionHeader</span>
                  <DocsPropControls :fields="FIELDS[id].heading" :values="state.props[id].heading" :inherit="INHERITED" @update="(name, value) => setProp(id, 'heading', name, value)" />
                </template>
                <template v-if="SECTION_BY_ID[id].wrapped">
                  <span class="mt-2 font-mono text-label-md text-on-surface-variant">MLandingSection</span>
                  <DocsPropControls :fields="FIELDS[id].section" :values="state.props[id].section" :inherit="INHERITED" @update="(name, value) => setProp(id, 'section', name, value)" />
                </template>
              </div>
            </div>
          </section>
        </div>
      </template>

      <MLandingFrame v-bind="frameProps(state)" :class="FONT_CLASS[state.page.font as string]">
        <template v-for="id in visible" :key="id">
          <MSiteHeader v-if="id === 'header'" v-bind="bound(state, 'header', 'block')" :items="nav">
            <!-- The featured card of a menu, over the page's halftone in place of an empty box. -->
            <template #featured="{ featured }">
              <a :href="featured.href" class="group/featured relative flex min-h-44 w-60 shrink-0 flex-col justify-end gap-1.5 self-stretch overflow-hidden bg-surface-container p-4 text-start focus-ring">
                <MShader preset="halftone" class="absolute inset-0" />
                <span class="absolute inset-0 bg-linear-to-t from-surface-container from-35% to-transparent" aria-hidden="true" />
                <span class="relative text-sm/5 font-semibold text-balance text-on-surface">{{ featured.title }}</span>
                <span class="relative text-[0.6875rem]/4 text-on-surface-variant">{{ featured.description }}</span>
                <span class="relative mt-1 inline-flex items-center gap-1 text-xs font-medium text-tone [--mz-icon-size:0.875rem]">
                  {{ featured.label }}
                  <MIcon name="arrow_forward" class="transition-transform motion-200 group-hover/featured:translate-x-0.5" />
                </span>
              </a>
            </template>
            <template #actions>
              <MButton variant="text" size="sm" href="#signin">
                Sign in
              </MButton>
              <MButton size="sm" :color="accent" href="#signup">
                Start for free
              </MButton>
            </template>
            <template #narrow-actions>
              <MButton size="sm" :color="accent" href="#signup">
                Start
              </MButton>
            </template>
          </MSiteHeader>

          <MHero v-else-if="id === 'hero'" v-bind="bound(state, 'hero', 'block')">
            <template #actions>
              <MButton :color="accent" trailing-icon="arrow_forward" href="#signup">
                Start for free
              </MButton>
              <MButton variant="outlined" href="#docs">
                Read the docs
              </MButton>
            </template>
            <template #media>
              <!-- Without a frame the hero has a picture, with one a shot of the product. -->
              <EditorialCurve v-if="state.props.hero.block.mediaFrame === false" class="w-full" />
              <StudioProductShot v-else />
            </template>
          </MHero>

          <template v-else>
            <!-- A heading in a section of its own, before a block whose lines meet the rails. -->
            <MLandingSection v-if="SECTION_BY_ID[id].heading" pad="sm" :band="!!state.props[id].section.band" :scheme="sectionScheme(id)">
              <MSectionHeader v-bind="bound(state, id, 'heading')" />
            </MLandingSection>

            <MLandingSection :id="id" v-bind="bound(state, id, 'section')" :ui="SECTION_BY_ID[id].heading ? HEADED : undefined">
              <MLogoCloud v-if="id === 'logos'" v-bind="bound(state, id, 'block')" :items="state.props.logos.block.marquee ? brands : brands.slice(0, 6)" />
              <MStats v-else-if="id === 'stats'" v-bind="bound(state, id, 'block')" :items="stats" />
              <MFeatureGrid v-else-if="id === 'bento'" v-bind="bound(state, id, 'block')" :items="bentoItems">
                <template #media="{ index }">
                  <StudioMedia v-if="bentoItems === bento || index < 2" kind="bento" :index="index" />
                </template>
              </MFeatureGrid>
              <MFeatureGrid v-else-if="id === 'rows'" v-bind="bound(state, id, 'block')" :items="rows">
                <template #media="{ index }">
                  <StudioMedia kind="rows" :index="index" />
                </template>
              </MFeatureGrid>
              <MFeatureGrid v-else-if="id === 'grid'" v-bind="bound(state, id, 'block')" :items="grid" />
              <MTestimonials v-else-if="id === 'testimonials'" v-bind="bound(state, id, 'block')" :items="quoteItems">
                <template v-if="spotlight" #media="{ item }">
                  <EditorialPortrait :name="item.name" />
                </template>
              </MTestimonials>
              <MPricingPlans v-else-if="id === 'pricing'" v-bind="bound(state, id, 'block')" v-model:period="period" :plans="plans">
                <template #footer>
                  <span>Companies younger than two years get a year of Pro for free.</span>
                  <MButton variant="text" size="sm" trailing-icon="arrow_forward" href="#startups">
                    Apply
                  </MButton>
                </template>
              </MPricingPlans>
              <MPricingCalculator v-else-if="id === 'calculator'" v-bind="bound(state, id, 'block')" :fields="meters">
                <template #actions>
                  <MButton block :color="accent" href="#signup">
                    Start with Pro
                  </MButton>
                </template>
              </MPricingCalculator>
              <MPricingTable v-else-if="id === 'compare'" v-bind="bound(state, id, 'block')" :period="period" :plans="plans" :sections="compare" />
              <MFaq v-else-if="id === 'faq'" v-bind="bound(state, id, 'block')" :items="faq" />
              <MCta v-else-if="id === 'cta'" v-bind="bound(state, id, 'block')" :actions="cta.actions">
                <!-- The hero's halftone again at the end of the page, clear in the middle for the words. -->
                <template v-if="state.props.cta.block.look === 'contrast'" #pattern>
                  <MShader preset="halftone" class="absolute inset-y-0 right-0 w-2/5 [mask-image:linear-gradient(to_right,transparent,black_70%)]" />
                </template>
                <template v-else-if="state.props.hero.block.shader === 'halftone'" #pattern>
                  <MShader preset="halftone" class="absolute inset-y-0 left-0 w-1/2 -scale-x-100" />
                  <MShader preset="halftone" class="absolute inset-y-0 right-0 w-1/2" />
                  <span class="absolute inset-0 bg-radial from-background from-25% to-transparent to-70%" />
                </template>
              </MCta>
              <MSiteFooter
                v-else-if="id === 'footer'"
                v-bind="bound(state, id, 'block')"
                :logo="acmeMark"
                :columns="footer.columns"
                :social="footer.social"
                :legal="footer.legal"
                :status="footer.status"
              />
            </MLandingSection>
          </template>
        </template>
      </MLandingFrame>
    </DocsWorkbench>
  </MProvider>
</template>
