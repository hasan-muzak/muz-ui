<script setup lang="ts">
import type { PricingPlan, PricingTableProps, PricingTableRow, PricingTableSection } from './pricing'
import { computed, ref, useId } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import PricingInfo from '../../internal/PricingInfo.vue'
import PricingPeriods from '../../internal/PricingPeriods.vue'
import PricingPrice from '../../internal/PricingPrice.vue'
import { usePricing } from '../../internal/usePricing'
import { useLandingLook, useLandingTone } from '../../utils/landing'
import { cellFor, highlightedPlan } from '../../utils/pricing'
import { TONE_CLASS } from '../../utils/tone'
import MButton from '../button/Button.vue'
import MIcon from '../icon/Icon.vue'
import MProvider from '../provider/Provider.vue'
import { pricingTableMaterial } from './pricing-table.material'
import { pricingTableNormal } from './pricing-table.normal'

const _props = withDefaults(defineProps<PricingTableProps>(), {
  plans: () => [],
  sections: () => [],
  contrastScheme: 'dark',
  sticky: true,
  showPrices: true,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** A plan's button was pressed. */
  select: [plan: PricingPlan, period: string | undefined]
}>()
defineSlots<{
  /** Replaces the text of the first header cell. */
  corner?: () => unknown
  /** Replaces what a plan's header cell holds. */
  plan?: (props: { plan: PricingPlan, highlighted: boolean }) => unknown
  /** Replaces the content of a cell. */
  cell?: (props: { plan: PricingPlan, row: PricingTableRow, section: PricingTableSection }) => unknown
}>()
/** The plan shown on a narrow table, which has room for one. The highlighted plan, else the first, when not bound. */
const shownPlan = defineModel<string>('shownPlan')

const props = useDefaults(_props, 'MPricingTable')
const { motionAttr } = useMotionSetting(props)
const look = useLandingLook(() => props.look)
/** Its own colour, else the frame's or section's, else the look's. */
const tone = useLandingTone(() => props.color, look)
const pricing = usePricing(props, computed(() => props.period))
const { messages, money, current } = pricing
const id = useId()

const recipe = useThemeRecipe({ material: pricingTableMaterial, normal: pricingTableNormal })
const ui = computed(() => recipe.value({ look: look.value }))

const highlighted = computed(() => highlightedPlan(props.plans))
const shown = computed(() => shownPlan.value ?? highlighted.value ?? props.plans[0]?.id)
const closed = ref(new Set<number>())
function toggle(index: number): void {
  const next = new Set(closed.value)
  if (!next.delete(index))
    next.add(index)
  closed.value = next
}
const BUTTON_RADIUS = {
  lined: 'sm',
  contrast: 'sm',
  soft: 'full',
  cards: undefined,
  plain: undefined,
} as const
const priceClasses = computed(() => ({
  price: ui.value.planPrice({ class: props.ui?.planPrice }),
  from: ui.value.priceFrom({ class: props.ui?.priceFrom }),
  currency: ui.value.priceCurrency({ class: props.ui?.priceCurrency }),
  amount: ui.value.priceAmount({ class: props.ui?.priceAmount }),
  unit: ui.value.priceUnit({ class: props.ui?.priceUnit }),
  priceText: ui.value.priceText({ class: props.ui?.priceText }),
}))
</script>

<template>
  <div
    :class="ui.root({ class: [TONE_CLASS[tone], props.ui?.root, props.class] })"
    :data-look="look"
    :data-mz-motion="motionAttr"
  >
    <div v-if="props.plans.length > 1" :class="ui.picker({ class: props.ui?.picker })">
      <PricingPeriods
        :periods="props.plans.map(plan => ({ value: plan.id, label: plan.name }))"
        :model-value="shown ?? ''"
        :label="messages.showPlan"
        :badges="[]"
        :classes="{
          switch: ui.pickerSwitch({ class: props.ui?.pickerSwitch }),
          option: ui.pickerOption({ class: props.ui?.pickerOption }),
          badge: '',
        }"
        @update:model-value="shownPlan = $event"
      />
    </div>

    <table :class="ui.table({ class: props.ui?.table })" :aria-labelledby="props.title ? `${id}-title` : undefined">
      <!--
        A fixed table takes its widths from here. On a phone the hidden plans' cells are gone, so
        the one shown moves into the first plan column: that one keeps the half beside the labels.
      -->
      <colgroup>
        <col :class="ui.labelColumn({ class: props.ui?.labelColumn })">
        <col
          v-for="(plan, index) in props.plans"
          :key="plan.id"
          :data-off="index === 0 ? undefined : ''"
          :class="ui.planColumn({ class: props.ui?.planColumn })"
        >
      </colgroup>
      <thead :class="ui.head({ class: props.ui?.head })">
        <tr>
          <th scope="col" :class="ui.corner({ class: [!props.sticky && 'static', props.ui?.corner] })">
            <div :id="`${id}-title`" :class="ui.cornerInner({ class: props.ui?.cornerInner })">
              <slot name="corner">
                {{ props.title }}
                <span v-if="!props.title" class="sr-only">{{ messages.feature }}</span>
              </slot>
            </div>
          </th>
          <th
            v-for="plan in props.plans"
            :key="plan.id"
            scope="col"
            :class="ui.planCell({ class: [!props.sticky && 'static', props.ui?.planCell] })"
            :data-off="plan.id === shown ? undefined : ''"
            :data-highlighted="plan.id === highlighted ? '' : undefined"
          >
            <MProvider
              local
              :scheme="look === 'contrast' && plan.id === highlighted ? props.contrastScheme : undefined"
              :defaults="{ MButton: { radius: BUTTON_RADIUS[look] } }"
            >
              <div :class="ui.planInner({ highlight: plan.id === highlighted, class: props.ui?.planInner })">
                <slot name="plan" :plan="plan" :highlighted="plan.id === highlighted">
                  <span :class="ui.planName({ class: props.ui?.planName })">
                    <MIcon v-if="plan.icon" :name="plan.icon" />
                    {{ plan.name }}
                  </span>
                  <PricingPrice
                    v-if="props.showPrices"
                    :plan="plan"
                    :price="pricing.priceOf(plan)"
                    :money="money"
                    :unit="plan.unit ?? current?.unit ?? messages.perMonth"
                    :from="messages.from"
                    :classes="priceClasses"
                  />
                  <MButton
                    v-if="props.showPrices && plan.cta"
                    size="sm"
                    :variant="plan.cta.variant ?? (plan.id === highlighted ? 'filled' : 'outlined')"
                    :color="tone"
                    :to="plan.cta.to"
                    :href="plan.cta.href"
                    :disabled="plan.cta.disabled"
                    :class="ui.planCta({ class: props.ui?.planCta })"
                    @click="emit('select', plan, current?.value)"
                  >
                    {{ plan.cta.label }}
                  </MButton>
                </slot>
              </div>
            </MProvider>
          </th>
        </tr>
      </thead>

      <tbody v-for="(section, sectionIndex) in props.sections" :key="section.title" :class="ui.section({ class: props.ui?.section })">
        <tr>
          <th :colspan="props.plans.length + 1" scope="colgroup" :class="ui.sectionCell({ class: props.ui?.sectionCell })">
            <button
              v-if="props.collapsible"
              type="button"
              :class="ui.sectionToggle({ class: props.ui?.sectionToggle })"
              :aria-expanded="!closed.has(sectionIndex)"
              @click="toggle(sectionIndex)"
            >
              <MIcon v-if="section.icon" :name="section.icon" />
              <span class="grow">{{ section.title }}</span>
              <MIcon :name="closed.has(sectionIndex) ? 'expand_more' : 'expand_less'" class="text-on-surface-variant" />
            </button>
            <span v-else :class="ui.sectionTitle({ class: props.ui?.sectionTitle })">
              <MIcon v-if="section.icon" :name="section.icon" />
              {{ section.title }}
            </span>
            <span v-if="section.description" class="block" :class="ui.sectionDescription({ class: props.ui?.sectionDescription })">{{ section.description }}</span>
          </th>
        </tr>
        <tr
          v-for="row in section.rows"
          :key="row.label"
          :class="ui.row({ open: !closed.has(sectionIndex), class: props.ui?.row })"
        >
          <th scope="row" :class="ui.label({ class: props.ui?.label })">
            <span :class="ui.labelText({ class: props.ui?.labelText })">{{ row.label }}</span>
            <span v-if="row.badge" :class="ui.badge({ class: props.ui?.badge })">{{ row.badge }}</span>
            <PricingInfo v-if="row.info" :text="row.info" :label="messages.moreInfo" :class="ui.info({ class: props.ui?.info })" />
            <span v-if="row.description" :class="ui.description({ class: props.ui?.description })">{{ row.description }}</span>
          </th>
          <td
            v-for="(plan, planIndex) in props.plans"
            :key="plan.id"
            :class="ui.cell({ highlight: plan.id === highlighted, class: props.ui?.cell })"
            :data-off="plan.id === shown ? undefined : ''"
          >
            <slot name="cell" :plan="plan" :row="row" :section="section">
              <template v-for="cell in [cellFor(row.values, plan.id, planIndex, money.locale)]" :key="cell.kind">
                <template v-if="cell.kind === 'check'">
                  <MIcon name="check" :class="ui.check({ class: props.ui?.check })" />
                  <span class="sr-only">{{ messages.included }}</span>
                </template>
                <template v-else-if="cell.kind === 'minus'">
                  <MIcon name="remove" :class="ui.minus({ class: props.ui?.minus })" />
                  <span class="sr-only">{{ messages.notIncluded }}</span>
                </template>
                <span v-else>{{ cell.text }}</span>
                <PricingInfo v-if="cell.info" :text="cell.info" :label="messages.moreInfo" :class="ui.info({ class: props.ui?.info })" />
                <span v-if="cell.note" :class="ui.note({ class: props.ui?.note })">{{ cell.note }}</span>
              </template>
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
