<script setup lang="ts">
import type { PricingCalculatorField, PricingCalculatorProps, PricingEstimate, PricingEstimateLine, PricingValues } from './pricing'
import { computed, ref, useId, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import PricingInfo from '../../internal/PricingInfo.vue'
import { usePricing } from '../../internal/usePricing'
import { useLandingLook, useLandingTone } from '../../utils/landing'
import { fillText, initialValues, meterCost, moneyParts, tieredCost } from '../../utils/pricing'
import { TONE_CLASS } from '../../utils/tone'
import MIcon from '../icon/Icon.vue'
import MNumberField from '../number-field/NumberField.vue'
import MProvider from '../provider/Provider.vue'
import MSelect from '../select/Select.vue'
import MSlider from '../slider/Slider.vue'
import { pricingCalculatorMaterial } from './pricing-calculator.material'
import { pricingCalculatorNormal } from './pricing-calculator.normal'

const _props = withDefaults(defineProps<PricingCalculatorProps>(), {
  fields: () => [],
  layout: 'sidebar',
  contrastScheme: 'dark',
  showLines: true,
  disableAnimation: undefined,
})
defineSlots<{
  /** Replaces the control of a field. */
  field?: (props: { field: PricingCalculatorField, value: number | string, set: (value: number | string) => void }) => unknown
  /** Replaces the whole summary. */
  summary?: (props: { estimate: PricingEstimate, values: PricingValues }) => unknown
  /** Below the total, such as a comparison with another provider. */
  details?: (props: { estimate: PricingEstimate, values: PricingValues }) => unknown
  /** Buttons at the end of the summary. */
  actions?: (props: { estimate: PricingEstimate, values: PricingValues }) => unknown
}>()
/** The values by `key`. Works without `v-model`; the fields' defaults are then the start. */
const model = defineModel<PricingValues>()

const props = useDefaults(_props, 'MPricingCalculator')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
const { messages, money, format } = usePricing(props, ref(undefined))
const id = useId()

const recipe = useThemeRecipe({ material: pricingCalculatorMaterial, normal: pricingCalculatorNormal })
const ui = computed(() => recipe.value({ look: look.value, layout: props.layout }))

/* ── Values ── */
const values = ref<PricingValues>(initialValues(props.fields, model.value))
watch(model, (given) => {
  if (given) {
    values.value = initialValues(props.fields, {
      ...values.value,
      ...given,
    })
  }
}, { deep: true })
watch(() => props.fields, fields => values.value = initialValues(fields, values.value))
function set(key: string, value: number | string | null): void {
  values.value = { ...values.value, [key]: value ?? 0 }
  model.value = values.value
}
const numberOf = (field: PricingCalculatorField): number => Number(values.value[field.key] ?? 0)

function controlOf(field: PricingCalculatorField): string {
  return field.control
    ?? (field.options?.length
      ? 'choice'
      : field.max !== undefined
        ? 'slider'
        : 'number')
}
function numberText(field: PricingCalculatorField, value: number): string {
  const text = new Intl.NumberFormat(money.value.locale, field.format).format(value)
  return field.unit
    ? `${text} ${field.unit}`
    : text
}

/* ── Estimate ── */
const estimate = computed<PricingEstimate>(() => {
  if (props.estimate)
    return props.estimate(values.value)
  const lines: PricingEstimateLine[] = []
  if (props.base)
    lines.push({ label: messages.value.base, amount: props.base })
  for (const field of props.fields) {
    const value = numberOf(field)
    const cost = meterCost(field, value)
    if (cost === undefined)
      continue
    // The detail must add up to the amount: what is billed, times the rate, or "down to" the
    // last rate for graduated tiers, where no single rate gives the cost.
    const billable = Math.max(0, value - (field.included ?? 0))
    const reached = field.tiers?.length
      ? tieredCost(billable, field.tiers, { mode: field.tierMode, per: field.per }).tier
      : 0
    const rate = field.tiers?.length
      ? field.tiers[reached]?.rate
      : field.rate
    const amount = field.included
      ? fillText(messages.value.over, {
          amount: numberText(field, billable),
          included: numberText(field, field.included),
        })
      : numberText(field, value)
    const rateText = rate === undefined
      ? ''
      : `${format(rate)}${field.rateUnit
        ? ` ${field.rateUnit}`
        : ''}`
    const graduated = field.tiers?.length && field.tierMode !== 'volume' && reached > 0
    lines.push({
      label: field.label,
      amount: cost,
      detail: !rateText
        ? amount
        : graduated
          ? `${amount}, ${fillText(messages.value.downTo, { rate: rateText })}`
          : `${amount} × ${rateText}`,
    })
  }
  return { total: Math.round(lines.reduce((sum, line) => sum + line.amount, 0) * 100) / 100, lines }
})
const totalParts = computed(() => moneyParts(estimate.value.total, {
  ...money.value,
  decimals: Number.isInteger(estimate.value.total)
    ? 0
    : 2,
}))
function lineAmount(amount: number): string {
  return amount === 0
    ? messages.value.free
    : format(amount)
}
</script>

<template>
  <section
    :class="ui.root({ class: [TONE_CLASS[tone], props.ui?.root, props.class] })"
    :data-look="look"
    :data-layout="props.layout"
    :data-mz-motion="motionAttr"
    :aria-labelledby="props.title ? `${id}-title` : undefined"
  >
    <div :class="ui.frame({ class: props.ui?.frame })">
      <div :class="ui.main({ class: props.ui?.main })">
        <h3 v-if="props.title" :id="`${id}-title`" :class="ui.title({ class: props.ui?.title })">
          {{ props.title }}
        </h3>
        <div :class="ui.fields({ class: props.ui?.fields })">
          <div v-for="field in props.fields" :key="field.key" :class="ui.field({ class: props.ui?.field })">
            <slot name="field" :field="field" :value="values[field.key]!" :set="(value: number | string) => set(field.key, value)">
              <template v-if="controlOf(field) === 'slider'">
                <div :class="ui.fieldHead({ class: props.ui?.fieldHead })">
                  <span :id="`${id}-${field.key}`" :class="ui.fieldLabel({ class: props.ui?.fieldLabel })">
                    {{ field.label }}
                    <PricingInfo v-if="field.info" :text="field.info" :label="messages.moreInfo" :class="ui.info({ class: props.ui?.info })" />
                  </span>
                  <span :class="ui.fieldValue({ class: props.ui?.fieldValue })" aria-hidden="true">{{ numberText(field, numberOf(field)) }}</span>
                </div>
                <MSlider
                  :model-value="numberOf(field)"
                  :min="field.min ?? 0"
                  :max="field.max"
                  :step="field.step ?? 1"
                  :format="(value: number) => numberText(field, value)"
                  :aria-labelledby="`${id}-${field.key}`"
                  :color="tone"
                  value-label="never"
                  @update:model-value="set(field.key, $event as number)"
                />
              </template>
              <MNumberField
                v-else-if="controlOf(field) === 'number'"
                :model-value="numberOf(field)"
                :label="field.label"
                :min="field.min"
                :max="field.max"
                :step="field.step"
                :format="field.format"
                :suffix="field.unit"
                label-placement="top"
                @update:model-value="set(field.key, $event ?? null)"
              />
              <MSelect
                v-else-if="controlOf(field) === 'select'"
                :model-value="values[field.key]"
                :label="field.label"
                :options="(field.options ?? []).map(option => ({ value: option.value, label: option.label, disabled: option.disabled }))"
                label-placement="top"
                @update:model-value="set(field.key, $event as string)"
              />
              <fieldset v-else class="flex min-w-0 flex-col gap-2">
                <legend :class="ui.fieldLabel({ class: ['mb-2', props.ui?.fieldLabel] })">
                  {{ field.label }}
                </legend>
                <div :class="ui.choices({ class: props.ui?.choices })">
                  <label v-for="option in field.options" :key="option.value" :class="ui.choice({ class: props.ui?.choice })">
                    <input
                      type="radio"
                      class="sr-only"
                      :name="`${id}-${field.key}`"
                      :value="option.value"
                      :checked="values[field.key] === option.value"
                      :disabled="option.disabled"
                      @change="set(field.key, option.value)"
                    >
                    <span :class="ui.choiceLabel({ class: props.ui?.choiceLabel })">
                      {{ option.label }}
                      <MIcon name="check" :class="ui.choiceCheck({ class: props.ui?.choiceCheck })" />
                    </span>
                    <span v-if="option.detail || option.description" :class="ui.choiceDetail({ class: props.ui?.choiceDetail })">
                      {{ [option.description, option.detail].filter(Boolean).join(' · ') }}
                    </span>
                  </label>
                </div>
              </fieldset>
              <p v-if="field.description && controlOf(field) === 'slider'" :class="ui.fieldDescription({ class: props.ui?.fieldDescription })">
                {{ field.description }}
              </p>
            </slot>
          </div>
        </div>
      </div>

      <MProvider local :scheme="look === 'contrast' ? props.contrastScheme : undefined">
        <div :class="ui.summary({ class: props.ui?.summary })">
          <slot name="summary" :estimate="estimate" :values="values">
            <div class="flex flex-col gap-1">
              <p :class="ui.summaryTitle({ class: props.ui?.summaryTitle })">
                {{ messages.estimate }}
              </p>
              <p :class="ui.total({ class: props.ui?.total })" aria-live="polite" aria-atomic="true">
                <span v-if="totalParts.before" :class="ui.currency({ class: props.ui?.currency })">{{ totalParts.before }}</span>
                <span :class="ui.amount({ class: props.ui?.amount })">{{ totalParts.number }}</span>
                <span v-if="totalParts.after" :class="ui.currency({ class: props.ui?.currency })">{{ totalParts.after }}</span>
                <span :class="ui.unit({ class: props.ui?.unit })">{{ props.unit ?? messages.perMonth }}</span>
              </p>
              <p v-if="estimate.detail" :class="ui.detail({ class: props.ui?.detail })">
                {{ estimate.detail }}
              </p>
            </div>
            <ul v-if="props.showLines && estimate.lines?.length" :class="ui.lines({ class: props.ui?.lines })">
              <li v-for="line in estimate.lines" :key="line.label" :class="ui.line({ class: props.ui?.line })">
                <span :class="ui.lineLabel({ class: props.ui?.lineLabel })">
                  {{ line.label }}
                  <span v-if="line.detail" :class="ui.lineDetail({ class: props.ui?.lineDetail })">{{ line.detail }}</span>
                </span>
                <span :class="ui.lineAmount({ class: props.ui?.lineAmount })">{{ lineAmount(line.amount) }}</span>
              </li>
            </ul>
            <p v-if="props.yearly" :class="ui.yearly({ class: props.ui?.yearly })">
              <span>{{ messages.perYear }}</span>
              <span class="tabular-nums">{{ format(Math.round(estimate.total * 12 * 100) / 100) }}</span>
            </p>
            <slot name="details" :estimate="estimate" :values="values" />
            <div v-if="$slots.actions" :class="ui.actions({ class: props.ui?.actions })">
              <slot name="actions" :estimate="estimate" :values="values" />
            </div>
          </slot>
        </div>
      </MProvider>
    </div>
  </section>
</template>
