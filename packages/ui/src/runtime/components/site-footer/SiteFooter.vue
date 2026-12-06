<script setup lang="ts">
import type { SchemePreference } from '../../config'
import type { LandingLink } from '../../internal/landing'
import type { SiteFooterProps, SiteFooterSocial, SiteFooterState } from './site-footer'
import { computed, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useColorScheme } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { BRAND_NAMES, externalAttrs } from '../../internal/landing'
import LandingLogo from '../../internal/LandingLogo'
import SubscribeForm from '../../internal/SubscribeForm.vue'
import { useLinkResolver } from '../../internal/useLink'
import { BAND_ROOT, useLandingBand, useLandingLook, useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import { SITE_FOOTER_MESSAGES } from './site-footer'
import { siteFooterMaterial } from './site-footer.material'
import { siteFooterNormal } from './site-footer.normal'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SiteFooterProps>(), {
  layout: 'columns',
  brandTo: '/',
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the brand: logo and name. */
  brand?: () => unknown
  /** Below the brand, after the description: badges, an address, a "backed by". */
  about?: () => unknown
  /** Replaces the newsletter. */
  newsletter?: () => unknown
  /** Replaces a column of links. */
  column?: (props: { column: { title: string, links: LandingLink[] }, index: number }) => unknown
  /** Replaces the profiles. */
  social?: () => unknown
  /** Replaces the status pill. */
  status?: () => unknown
  /** At the end of the last row, before the scheme switch: a language menu, a region. */
  settings?: () => unknown
  /** Replaces the giant letters at the bottom. */
  wordmark?: () => unknown
}>()

const props = useDefaults(_props, 'MSiteFooter')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
/** In a section that is a dark band, the band is the box: no fill or room of its own. */
const inBand = useLandingBand()
const recipe = useThemeRecipe({ material: siteFooterMaterial, normal: siteFooterNormal })
const resolveLink = useLinkResolver()
const { preference } = useColorScheme()
const t = computed(() => ({
  ...SITE_FOOTER_MESSAGES,
  ...props.messages,
}))
const newsletterId = useId()

const ui = computed(() => recipe.value({ look: look.value, layout: props.layout }))
const home = computed(() => resolveLink(props.brandTo))
/** Outside `columns` the links are one row, without the titles of their columns. */
const flatLinks = computed(() => (props.columns ?? []).flatMap(column => column.links))
const wordmark = computed(() => typeof props.wordmark === 'string'
  ? props.wordmark
  : props.wordmark
    ? props.brand
    : undefined)

const STATE_TONE: Record<SiteFooterState, string> = {
  operational: TONE_CLASS.success,
  degraded: TONE_CLASS.warning,
  outage: TONE_CLASS.error,
  maintenance: TONE_CLASS.info,
}
const status = computed(() => {
  if (!props.status)
    return undefined
  const state = props.status.state ?? 'operational'
  return {
    state,
    label: props.status.label ?? t.value[state],
    link: props.status.href
      ? resolveLink(undefined, props.status.href)
      : undefined,
  }
})

function socialLabel(social: SiteFooterSocial): string {
  return social.label ?? BRAND_NAMES[social.platform ?? ''] ?? social.platform ?? social.href
}
function linkOf(link: LandingLink) {
  const resolved = resolveLink(link.to, link.href)
  return resolved && {
    is: resolved.is,
    attrs: {
      ...resolved.attrs,
      ...externalAttrs(link),
    },
  }
}

const SCHEMES: { value: SchemePreference, icon: string, label: 'light' | 'system' | 'dark' }[] = [
  { value: 'light', icon: 'light_mode', label: 'light' },
  { value: 'auto', icon: 'computer', label: 'system' },
  { value: 'dark', icon: 'dark_mode', label: 'dark' },
]
</script>

<template>
  <MProvider local :scheme="look === 'contrast' ? 'dark' : undefined">
    <footer
      v-bind="$attrs"
      :class="ui.root({ class: [TONE_CLASS[tone], look === 'contrast' && inBand && BAND_ROOT, props.ui?.root, props.class] })"
      :style="{ '--mz-footer-cols': Math.min(Math.max(props.columns?.length ?? 1, 1), 4) }"
      :data-mz-motion="motionAttr"
      :data-look="look"
      :data-layout="props.layout"
    >
      <div :class="ui.inner()">
        <div :class="ui.top({ class: props.ui?.top })">
          <div :class="ui.brand({ class: props.ui?.brand })">
            <slot name="brand">
              <component
                :is="home?.is ?? 'span'"
                v-if="props.brand || props.logo || props.logoSrc"
                v-bind="home?.attrs"
                :class="ui.home()"
              >
                <span v-if="props.logo || props.logoSrc" :class="ui.logo({ class: props.ui?.logo })">
                  <LandingLogo :logo="props.logo" :src="props.logoSrc" />
                </span>
                <span v-if="props.brand" :class="ui.name({ class: props.ui?.name })">{{ props.brand }}</span>
              </component>
            </slot>
            <p v-if="props.description" :class="ui.description({ class: props.ui?.description })">
              {{ props.description }}
            </p>
            <slot name="about" />
            <div v-if="props.newsletter || $slots.newsletter" :class="ui.newsletter({ class: props.ui?.newsletter })">
              <slot name="newsletter">
                <p :id="newsletterId" :class="ui.newsletterTitle()">
                  {{ t.newsletterTitle }}
                </p>
                <SubscribeForm
                  :label="t.newsletterLabel"
                  :submit-label="t.subscribe"
                  :success="t.subscribed"
                  :error="t.error"
                  :on-submit="props.onSubscribe"
                  :radius="look === 'soft' ? 'full' : undefined"
                  :describedby="newsletterId"
                />
              </slot>
            </div>
            <ul v-if="props.layout !== 'centered' && (props.social?.length || $slots.social)" :aria-label="t.social" :class="ui.social({ class: props.ui?.social })">
              <slot name="social">
                <li v-for="(social, index) in props.social" :key="index">
                  <a :href="social.href" :aria-label="socialLabel(social)" :class="ui.socialLink()" target="_blank" rel="noopener noreferrer">
                    <LandingLogo :logo="social.logo ?? social.platform" :icon="social.icon" />
                  </a>
                </li>
              </slot>
            </ul>
          </div>

          <nav v-if="props.columns?.length" :aria-label="props.brand" :class="props.layout === 'columns' ? ui.columns({ class: props.ui?.columns }) : undefined">
            <template v-if="props.layout === 'columns'">
              <div v-for="(column, index) in props.columns" :key="index" :class="ui.column({ class: props.ui?.column })">
                <slot name="column" :column="column" :index="index">
                  <p :class="ui.columnTitle({ class: props.ui?.columnTitle })">
                    {{ column.title }}
                  </p>
                  <ul :class="ui.links({ class: props.ui?.links })">
                    <li v-for="(link, i) in column.links" :key="i">
                      <component :is="linkOf(link)?.is ?? 'span'" v-bind="linkOf(link)?.attrs" :class="ui.link({ class: props.ui?.link })">
                        {{ link.label }}
                      </component>
                    </li>
                  </ul>
                </slot>
              </div>
            </template>
            <ul v-else :class="ui.links({ class: props.ui?.links })">
              <li v-for="(link, i) in flatLinks" :key="i">
                <component :is="linkOf(link)?.is ?? 'span'" v-bind="linkOf(link)?.attrs" :class="ui.link({ class: props.ui?.link })">
                  {{ link.label }}
                </component>
              </li>
            </ul>
          </nav>

          <ul v-if="props.layout === 'centered' && (props.social?.length || $slots.social)" :aria-label="t.social" :class="ui.social({ class: props.ui?.social })">
            <slot name="social">
              <li v-for="(social, index) in props.social" :key="index">
                <a :href="social.href" :aria-label="socialLabel(social)" :class="ui.socialLink()" target="_blank" rel="noopener noreferrer">
                  <LandingLogo :logo="social.logo ?? social.platform" :icon="social.icon" />
                </a>
              </li>
            </slot>
          </ul>
        </div>

        <div :class="ui.bottom({ class: props.ui?.bottom })">
          <slot name="status">
            <component
              :is="status.link?.is ?? 'span'"
              v-if="status"
              v-bind="status.link?.attrs"
              :class="ui.status({ class: [STATE_TONE[status.state], props.ui?.status] })"
              :data-state="status.state"
            >
              <span aria-hidden="true" :class="ui.statusDot()" />
              {{ status.label }}
            </component>
          </slot>
          <p v-if="props.copyright" :class="ui.copyright({ class: props.ui?.copyright })">
            {{ props.copyright }}
          </p>
          <ul v-if="props.legal?.length" :class="ui.legal({ class: props.ui?.legal })">
            <li v-for="(link, i) in props.legal" :key="i">
              <component :is="linkOf(link)?.is ?? 'span'" v-bind="linkOf(link)?.attrs" :class="ui.legalLink()">
                {{ link.label }}
              </component>
            </li>
          </ul>
          <div v-if="$slots.settings || props.schemeSwitch" :class="ui.settings()">
            <slot name="settings" />
            <div v-if="props.schemeSwitch" role="group" :aria-label="t.scheme" :class="ui.scheme()">
              <button
                v-for="scheme in SCHEMES"
                :key="scheme.value"
                type="button"
                :aria-label="t[scheme.label]"
                :aria-pressed="preference === scheme.value"
                :class="ui.schemeButton()"
                @click="preference = scheme.value"
              >
                <MIcon :name="scheme.icon" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="wordmark || $slots.wordmark" aria-hidden="true" :class="ui.wordmark({ class: props.ui?.wordmark })">
        <slot name="wordmark">
          <span :class="ui.wordmarkText()">{{ wordmark }}</span>
        </slot>
      </div>
    </footer>
  </MProvider>
</template>
