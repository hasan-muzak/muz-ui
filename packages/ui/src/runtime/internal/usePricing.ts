import type { ComputedRef, Ref } from 'vue'
import type { PricingMessages, PricingPeriod, PricingPlan, ResolvedPrice } from '../components/pricing/pricing'
import type { MoneyOptions } from '../utils/pricing'
import { computed } from 'vue'
import { PRICING_MESSAGES } from '../components/pricing/pricing'
import { useMuzContext } from '../composables/useMuz'
import { DEFAULT_PERIODS, fillText, formatMoney, resolvePrice } from '../utils/pricing'

interface PricingSettings {
  currency?: string
  locale?: string
  messages?: Partial<PricingMessages>
  periods?: PricingPeriod[]
}

export interface PricingState {
  messages: ComputedRef<PricingMessages>
  money: ComputedRef<MoneyOptions>
  periods: ComputedRef<PricingPeriod[]>
  /** The period in effect: the model, else the first. */
  current: ComputedRef<PricingPeriod | undefined>
  /** The badge beside each period, written. */
  badges: ComputedRef<(string | undefined)[]>
  format: (amount: number) => string
  /** The price of a plan now, at a use. */
  priceOf: (plan: PricingPlan, usage?: number) => ResolvedPrice
  /** The text below a plan's price, filled in. Empty when there is none. */
  noteOf: (plan: PricingPlan, price: ResolvedPrice) => string
}

/** What the plans and the comparison table share: words, money, periods. */
export function usePricing(props: PricingSettings, period: Readonly<Ref<string | undefined>>): PricingState {
  const context = useMuzContext()
  const messages = computed(() => ({
    ...PRICING_MESSAGES,
    ...props.messages,
  }))
  const money = computed<MoneyOptions>(() => ({
    currency: props.currency ?? 'USD',
    locale: props.locale ?? context.locale.value,
  }))
  const periods = computed(() => props.periods ?? DEFAULT_PERIODS)
  const current = computed(() => periods.value.find(item => item.value === period.value) ?? periods.value[0])
  const badges = computed(() => periods.value.map((item) => {
    if (item.badge !== undefined)
      return item.badge || undefined
    if (!item.discount)
      return undefined
    const percent = new Intl.NumberFormat(money.value.locale, { style: 'percent', maximumFractionDigits: 1 }).format(item.discount)
    return fillText(messages.value.save, { percent })
  }))
  const format = (amount: number): string => formatMoney(amount, money.value)

  return {
    messages,
    money,
    periods,
    current,
    badges,
    format,
    priceOf: (plan, usage) => resolvePrice(plan, current.value, usage),
    noteOf(plan, price) {
      const own = typeof plan.note === 'string'
        ? plan.note
        : plan.note?.[current.value?.value ?? '']
      // A period's note says what is paid at once, which says nothing for a free plan.
      const text = own ?? (price.amount
        ? current.value?.note
        : undefined)
      if (!text)
        return ''
      return fillText(text, {
        price: price.amount === undefined
          ? ''
          : format(price.amount),
        total: price.total === undefined
          ? ''
          : format(price.total),
      })
    },
  }
}
