import type {
  PricingCalculatorField,
  PricingCell,
  PricingEstimate,
  PricingEstimateLine,
  PricingPeriod,
  PricingPlan,
  PricingPrice,
  PricingTier,
  PricingTierMode,
  PricingValues,
  ResolvedPrice,
} from '../components/pricing/pricing'

/** Monthly, and yearly at 20% less: what most SaaS pricing pages offer. */
export const DEFAULT_PERIODS: PricingPeriod[] = [
  { value: 'month', label: 'Monthly' },
  {
    value: 'year',
    label: 'Yearly',
    discount: 0.2,
    months: 12,
    note: '{total} billed yearly',
  },
]

/** Cents, so `0.1 + 0.2` is `0.3` and a discount does not leave `15.999999`. */
function cents(value: number): number {
  return Math.round(value * 100) / 100
}

/** A price for one period: given for it, or the one price less the period's discount. */
export function priceFor(price: PricingPrice | undefined, period: PricingPeriod | undefined): number | undefined {
  if (price === undefined)
    return undefined
  if (typeof price === 'number')
    return cents(price * (1 - (period?.discount ?? 0)))
  return period
    ? price[period.value]
    : Object.values(price)[0]
}

/** The tier of a plan that covers `usage`, or `undefined` when none reaches it. */
export function tierFor<T extends { upTo: number }>(tiers: T[], usage: number): T | undefined {
  return tiers.find(tier => usage <= tier.upTo)
}

/** What a plan costs in a period, at a use when it has tiers. */
export function resolvePrice(plan: PricingPlan, period: PricingPeriod | undefined, usage?: number): ResolvedPrice {
  let price = plan.price
  let tier
  let short = false
  if (plan.tiers?.length && usage !== undefined) {
    tier = tierFor(plan.tiers, usage)
    short = !tier
    price = (tier ?? plan.tiers.at(-1)!).price
  }
  const amount = priceFor(price, period)
  return {
    amount,
    total: amount === undefined
      ? undefined
      : cents(amount * (period?.months ?? 1)),
    tier,
    short,
  }
}

/**
 * The plan to highlight: with a use, the first plan whose tiers reach it (plans without tiers do
 * not take part); otherwise the one marked `highlight`.
 */
export function highlightedPlan(plans: PricingPlan[], usage?: number): string | undefined {
  if (usage !== undefined && plans.some(plan => plan.tiers?.length)) {
    const fits = plans.find(plan => plan.tiers?.length && tierFor(plan.tiers, usage))
    if (fits)
      return fits.id
    // Beyond every tier: the last plan without tiers, as that is the talk with sales.
    return [...plans].reverse().find(plan => !plan.tiers?.length)?.id
  }
  return plans.find(plan => plan.highlight)?.id
}

export interface MoneyOptions {
  currency: string
  locale: string
  /** Digits after the separator. Whole amounts have none and others two; below 1, up to four. */
  decimals?: number
}

function fractionFor(amount: number, decimals?: number): Intl.NumberFormatOptions {
  if (decimals !== undefined)
    return { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
  if (Number.isInteger(amount))
    return { minimumFractionDigits: 0, maximumFractionDigits: 0 }
  if (Math.abs(amount) >= 1)
    return { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  return { minimumFractionDigits: 2, maximumFractionDigits: 4 }
}

/** `$1,234` or `$0.0025`, in the given language, never the browser's. */
export function formatMoney(amount: number, options: MoneyOptions): string {
  return new Intl.NumberFormat(options.locale, {
    style: 'currency',
    currency: options.currency,
    ...fractionFor(amount, options.decimals),
  }).format(amount)
}

/** The sign and the number apart, in their order for the language, so the number can be large and the sign small. */
export function moneyParts(amount: number, options: MoneyOptions): { before: string, number: string, after: string } {
  const parts = new Intl.NumberFormat(options.locale, {
    style: 'currency',
    currency: options.currency,
    ...fractionFor(amount, options.decimals),
  }).formatToParts(amount)
  const first = parts.findIndex(part => part.type !== 'currency' && part.type !== 'literal')
  const last = parts.findLastIndex(part => part.type !== 'currency' && part.type !== 'literal')
  const text = (from: number, to: number) => parts.slice(from, to).map(part => part.value).join('').trim()
  return {
    before: text(0, first),
    number: text(first, last + 1),
    after: text(last + 1, parts.length),
  }
}

/** `{total}` and the like in a text. */
export function fillText(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => key in values
    ? String(values[key])
    : match)
}

/**
 * The cost of `amount` units over volume tiers. `per` is how many units a rate is for (1000 for
 * a price per thousand). Returns the cost and the index of the tier the amount reaches.
 */
export function tieredCost(amount: number, tiers: PricingTier[], options: { mode?: PricingTierMode, per?: number } = {}): { cost: number, tier: number } {
  const per = options.per ?? 1
  if (amount <= 0 || !tiers.length)
    return { cost: 0, tier: 0 }
  // Beyond the last tier, the last one goes on.
  const found = tiers.findIndex(tier => tier.upTo === null || amount <= tier.upTo)
  const reached = found === -1
    ? tiers.length - 1
    : found
  if (options.mode === 'volume') {
    const tier = tiers[reached]!
    return {
      cost: cents(amount / per * tier.rate + (tier.flat ?? 0)),
      tier: reached,
    }
  }
  let cost = 0
  let from = 0
  for (const [i, tier] of tiers.entries()) {
    const to = i === tiers.length - 1
      ? Infinity
      : tier.upTo ?? Infinity
    const inside = Math.min(amount, to) - from
    if (inside > 0)
      cost += inside / per * tier.rate + (tier.flat ?? 0)
    from = to
    if (i >= reached)
      break
  }
  return {
    cost: cents(cost),
    tier: reached,
  }
}

/** What a field costs at a value: a meter over `included`, by `rate` or `tiers`. `undefined` for a field that is not a meter. */
export function meterCost(field: PricingCalculatorField, value: number): number | undefined {
  if (field.rate === undefined && !field.tiers?.length)
    return undefined
  const billable = Math.max(0, value - (field.included ?? 0))
  if (field.tiers?.length)
    return tieredCost(billable, field.tiers, { mode: field.tierMode, per: field.per }).cost
  return cents(billable / (field.per ?? 1) * field.rate!)
}

/** The start values of a calculator: `default`, else `min` or the first option. */
export function initialValues(fields: PricingCalculatorField[], given: PricingValues | undefined): PricingValues {
  const values: PricingValues = {}
  for (const field of fields) {
    values[field.key] = given?.[field.key]
      ?? field.default
      ?? (field.options?.length
        ? field.options[0]!.value
        : field.min ?? 0)
  }
  return values
}

/** The built-in estimate: a line per meter, and the base fee. */
export function defaultEstimate(fields: PricingCalculatorField[], values: PricingValues, options: { base?: number, baseLabel: string }): PricingEstimate {
  const lines: PricingEstimateLine[] = []
  if (options.base)
    lines.push({ label: options.baseLabel, amount: options.base })
  for (const field of fields) {
    const value = Number(values[field.key] ?? 0)
    const cost = meterCost(field, value)
    if (cost !== undefined)
      lines.push({ label: field.label, amount: cost })
  }
  return {
    total: cents(lines.reduce((sum, line) => sum + line.amount, 0)),
    lines,
  }
}

/** A cell of a comparison table, as one shape. */
export interface ResolvedCell {
  kind: 'check' | 'minus' | 'text'
  text?: string
  note?: string
  info?: string
}

/** The cell of a row for a plan: by its `id`, or by its place when the values are a list. */
export function cellFor(values: Record<string, PricingCell> | PricingCell[], planId: string, index: number, locale: string): ResolvedCell {
  const raw = Array.isArray(values)
    ? values[index]
    : values[planId]
  const own = raw !== null && typeof raw === 'object'
    ? raw
    : { value: raw }
  const value = own.value
  const extra = { note: own.note, info: own.info }
  if (value === true)
    return { kind: 'check', ...extra }
  if (value === false || value === null || value === undefined || value === '')
    return { kind: 'minus', ...extra }
  return {
    kind: 'text',
    text: typeof value === 'number'
      ? new Intl.NumberFormat(locale).format(value)
      : value,
    ...extra,
  }
}
