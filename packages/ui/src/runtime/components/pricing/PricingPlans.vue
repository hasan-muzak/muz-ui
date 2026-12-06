<script setup lang="ts">
import type { ButtonVariant } from '../button/button'
import type { PricingFeature, PricingPeriod, PricingPlan, PricingPlansProps, ResolvedPrice } from './pricing'
import { computed, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import PricingInfo from '../../internal/PricingInfo.vue'
import PricingPeriods from '../../internal/PricingPeriods.vue'
import PricingPrice from '../../internal/PricingPrice.vue'
import { usePricing } from '../../internal/usePricing'
import { useLandingLook, useLandingTone } from '../../utils/landing'
import { highlightedPlan } from '../../utils/pricing'
import { TONE_CLASS } from '../../utils/tone'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import MSlider from '../slider/Slider.vue'
import { pricingPlansMaterial } from './pricing-plans.material'
import { pricingPlansNormal } from './pricing-plans.normal'

const _props = withDefaults(defineProps<PricingPlansProps>(), {
  plans: () => [],
  layout: 'grid',
  contrastScheme: 'dark',
  switchAlign: 'center',
  headingLevel: 3,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A plan's button was pressed. */
  select: [plan: PricingPlan, period: string | undefined]
}>()
defineSlots<{
  /** Replaces the row of the switch, such as to add a currency picker beside it. */
  'toolbar'?: (props: { period: PricingPeriod | undefined, setPeriod: (value: string) => void }) => unknown
  /** Replaces a plan's badge. */
  'badge'?: (props: { plan: PricingPlan, highlighted: boolean }) => unknown
  /** Replaces a plan's price. */
  'price'?: (props: { plan: PricingPlan, price: ResolvedPrice, period: PricingPeriod | undefined }) => unknown
  /** Replaces a plan's button. */
  'cta'?: (props: { plan: PricingPlan, period: PricingPeriod | undefined, highlighted: boolean }) => unknown
  /** Replaces a line of a plan's list. */
  'feature'?: (props: { plan: PricingPlan, feature: PricingFeature }) => unknown
  /** After a plan's list. */
  'plan-footer'?: (props: { plan: PricingPlan, highlighted: boolean }) => unknown
  /** A row below the plans, such as a discount for startups. */
  'footer'?: () => unknown
}>()
/** The value of the chosen period. The first of `periods` when not bound. */
const period = defineModel<string>('period')
/** The chosen stop of `meter`: one of its steps, or `Infinity` for its custom stop. The first step when not bound. */
const usage = defineModel<number>('usage')

const props = useDefaults(_props, 'MPricingPlans')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
const pricing = usePricing(props, period)
const id = useId()
const { messages, money, periods, current, badges } = pricing

const recipe = useThemeRecipe({ material: pricingPlansMaterial, normal: pricingPlansNormal })
const ui = computed(() => recipe.value({ look: look.value, layout: props.layout, align: props.switchAlign }))

/* ── Use ── */
const stops = computed(() => props.meter
  ? [
      ...props.meter.steps,
      ...(props.meter.custom
        ? [Infinity]
        : []),
    ]
  : [])
const stopIndex = computed({
  get: () => Math.max(0, stops.value.indexOf(usage.value ?? stops.value[0]!)),
  set: (index: number) => { usage.value = stops.value[index] },
})
const usageAmount = computed(() => props.meter
  ? stops.value[stopIndex.value]
  : undefined)
function stopText(value: number | undefined): string {
  if (value === undefined)
    return ''
  if (value === Infinity)
    return messages.value.custom
  return new Intl.NumberFormat(money.value.locale, props.meter?.format ?? { notation: 'compact', maximumFractionDigits: 1 }).format(value)
}
const marks = computed(() => stops.value.map((value, index) => ({
  value: index,
  label: stopText(value),
})))

/* ── Plans ── */
const highlighted = computed(() => highlightedPlan(props.plans, usageAmount.value))
const fitsUsage = computed(() => usageAmount.value !== undefined && props.plans.some(plan => plan.tiers?.length))

interface ShownPlan {
  plan: PricingPlan
  price: ResolvedPrice
  note: string
  includes?: string
  badge?: string
  highlighted: boolean
  features: PricingFeature[]
}
const shown = computed<ShownPlan[]>(() => props.plans.map((plan) => {
  const price = pricing.priceOf(plan, usageAmount.value)
  const isHighlighted = plan.id === highlighted.value
  return {
    plan,
    price,
    note: pricing.noteOf(plan, price),
    includes: price.tier?.includes ?? plan.includes,
    badge: plan.badge ?? (isHighlighted
      ? (fitsUsage.value
          ? messages.value.fits
          : messages.value.recommended) || undefined
      : undefined),
    highlighted: isHighlighted,
    features: (plan.features ?? []).map(feature => typeof feature === 'string'
      ? { label: feature }
      : feature),
  }
}))
/** Notes keep their line in every plan once one has one, so prices and buttons stay in a row. */
const hasNotes = computed(() => shown.value.some(item => item.note))
const columns = computed(() => `repeat(${props.columns ?? (Math.min(props.plans.length, 4) || 1)}, minmax(0, 1fr))`)

const BUTTON_RADIUS = {
  lined: 'sm',
  contrast: 'sm',
  soft: 'full',
  cards: undefined,
  plain: undefined,
} as const
const QUIET: Record<string, ButtonVariant> = {
  lined: 'outlined',
  plain: 'outlined',
  cards: 'tonal',
  contrast: 'outlined',
  soft: 'tonal',
}
function ctaVariant(item: ShownPlan): ButtonVariant {
  return item.plan.cta?.variant ?? (item.highlighted
    ? 'filled'
    : QUIET[look.value]!)
}
const heading = computed(() => `h${props.headingLevel}`)
const unitOf = (plan: PricingPlan): string | undefined => plan.unit ?? current.value?.unit ?? messages.value.perMonth
function setPeriod(value: string): void {
  period.value = value
}
const priceClasses = computed(() => ({
  price: ui.value.price({ class: props.ui?.price }),
  from: ui.value.from({ class: props.ui?.from }),
  currency: ui.value.currency({ class: props.ui?.currency }),
  amount: ui.value.amount({ class: props.ui?.amount }),
  unit: ui.value.unit({ class: props.ui?.unit }),
  priceText: ui.value.priceText({ class: props.ui?.priceText }),
}))
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[tone], props.ui?.root, props.class] })"
    :data-look="look"
    :data-layout="props.layout"
    :data-mz-motion="motionAttr"
  >
    <slot name="toolbar" :period="current" :set-period="setPeriod">
      <div v-if="periods.length > 1" :class="ui.toolbar({ class: props.ui?.toolbar })">
        <PricingPeriods
          :periods="periods"
          :model-value="current?.value ?? ''"
          :label="messages.period"
          :badges="badges"
          :classes="{
            switch: ui.switch({ class: props.ui?.switch }),
            option: ui.option({ class: props.ui?.option }),
            badge: ui.optionBadge({ class: props.ui?.optionBadge }),
          }"
          @update:model-value="setPeriod"
        />
      </div>
    </slot>

    <div v-if="props.meter" :class="ui.usage({ class: props.ui?.usage })">
      <div class="flex flex-col gap-1">
        <span :id="`${id}-usage`" :class="ui.usageLabel({ class: props.ui?.usageLabel })">{{ props.meter.label }}</span>
        <span :class="ui.usageValue({ class: props.ui?.usageValue })" aria-hidden="true">{{ stopText(usageAmount) }}</span>
      </div>
      <MSlider
        v-model="stopIndex"
        :min="0"
        :max="Math.max(1, stops.length - 1)"
        step="marks"
        :marks="marks"
        :format="(index: number) => stopText(stops[index])"
        :aria-labelledby="`${id}-usage`"
        :color="tone"
        value-label="never"
      />
    </div>

    <div :class="ui.grid({ class: props.ui?.grid })" :style="{ '--mz-plan-columns': columns }">
      <MProvider
        v-for="item in shown"
        :key="item.plan.id"
        local
        :scheme="look === 'contrast' && item.highlighted ? props.contrastScheme : undefined"
        :defaults="{ MButton: { radius: BUTTON_RADIUS[look] } }"
      >
        <article
          :class="ui.plan({ highlight: item.highlighted, short: item.price.short, class: props.ui?.plan })"
          :data-highlighted="item.highlighted ? '' : undefined"
          :data-plan="item.plan.id"
          :aria-labelledby="`${id}-${item.plan.id}`"
        >
          <div :class="ui.head({ short: item.price.short, class: props.ui?.head })">
            <div :class="ui.intro({ class: props.ui?.intro })">
              <div :class="ui.nameRow({ class: props.ui?.nameRow })">
                <component :is="heading" :id="`${id}-${item.plan.id}`" :class="ui.name({ highlight: item.highlighted, class: props.ui?.name })">
                  <MIcon v-if="item.plan.icon" :name="item.plan.icon" />
                  {{ item.plan.name }}
                </component>
                <slot name="badge" :plan="item.plan" :highlighted="item.highlighted">
                  <span v-if="item.badge" :class="ui.badge({ highlight: item.highlighted, class: props.ui?.badge })">{{ item.badge }}</span>
                </slot>
              </div>
              <p v-if="item.plan.description" :class="ui.description({ class: props.ui?.description })">
                {{ item.plan.description }}
              </p>
            </div>

            <div :class="ui.priceBlock({ class: props.ui?.priceBlock })">
              <slot name="price" :plan="item.plan" :price="item.price" :period="current">
                <PricingPrice
                  :plan="item.plan"
                  :price="item.price"
                  :money="money"
                  :unit="unitOf(item.plan)"
                  :from="messages.from"
                  :classes="priceClasses"
                />
              </slot>
              <p v-if="hasNotes" :class="ui.note({ class: props.ui?.note })">
                {{ item.note }}
              </p>
              <p v-if="item.includes" :class="ui.includes({ class: props.ui?.includes })">
                {{ item.includes }}
              </p>
            </div>

            <div v-if="item.plan.cta || $slots.cta" :class="ui.cta({ class: props.ui?.cta })">
              <slot name="cta" :plan="item.plan" :period="current" :highlighted="item.highlighted">
                <MButton
                  v-if="item.plan.cta"
                  block
                  :variant="ctaVariant(item)"
                  :color="tone"
                  :to="item.plan.cta.to"
                  :href="item.plan.cta.href"
                  :icon="item.plan.cta.icon"
                  :trailing-icon="item.plan.cta.trailingIcon"
                  :disabled="item.plan.cta.disabled"
                  @click="emit('select', item.plan, current?.value)"
                >
                  {{ item.plan.cta.label }}
                </MButton>
              </slot>
            </div>
          </div>

          <div v-if="item.features.length || item.plan.featuresTitle || $slots['plan-footer']" :class="ui.body({ short: item.price.short, class: props.ui?.body })">
            <p v-if="item.plan.featuresTitle" :class="ui.featuresTitle({ class: props.ui?.featuresTitle })">
              {{ item.plan.featuresTitle }}
            </p>
            <ul v-if="item.features.length" :class="ui.features({ class: props.ui?.features })">
              <li v-for="feature in item.features" :key="feature.label" :class="ui.feature({ class: props.ui?.feature })">
                <slot name="feature" :plan="item.plan" :feature="feature">
                  <MIcon
                    :name="feature.icon ?? (feature.included === false ? 'remove' : 'check')"
                    :class="ui.featureIcon({ included: feature.included !== false, class: props.ui?.featureIcon })"
                  />
                  <span :class="ui.featureLabel({ included: feature.included !== false, class: props.ui?.featureLabel })">
                    <span v-if="feature.included === false" class="sr-only">{{ messages.notIncluded }}: </span>
                    {{ feature.label }}
                    <span v-if="feature.badge" :class="ui.badge({ class: ['ms-1 align-middle', props.ui?.badge] })">{{ feature.badge }}</span>
                    <PricingInfo v-if="feature.info" :text="feature.info" :label="messages.moreInfo" :class="ui.info({ class: props.ui?.info })" />
                  </span>
                </slot>
              </li>
            </ul>
            <slot name="plan-footer" :plan="item.plan" :highlighted="item.highlighted" />
          </div>
        </article>
      </MProvider>
    </div>

    <MProvider v-if="$slots.footer" local :scheme="look === 'contrast' ? props.contrastScheme : undefined">
      <div :class="ui.footer({ class: props.ui?.footer })">
        <slot name="footer" />
      </div>
    </MProvider>
  </div>
</template>
