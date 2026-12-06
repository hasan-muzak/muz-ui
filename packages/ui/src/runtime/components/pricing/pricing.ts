import type { AccentFamily } from '../../color/roles'
import type { ResolvedScheme } from '../../config'
import type { LandingLook } from '../../utils/landing'
import type { ClassValue } from '../../utils/tv'
import type { ButtonVariant } from '../button/button'

/* ── Periods and prices ─────────────────────────────────────────────────── */

/** A way to pay: monthly, yearly, or any other. */
export interface PricingPeriod {
  /** Identifies the period in `v-model:period` and in prices given per period. */
  value: string
  /** Text of the switch. */
  label: string
  /**
   * Share taken off a plan that has one price, from 0 to 1: `0.2` shows 80% of it. A plan that
   * gives a price for this period keeps that price.
   */
  discount?: number
  /** Months one payment covers, for `{total}` in notes. @default 1 */
  months?: number
  /** Beside the switch, such as `Save 20%`. Without it, a discount says `messages.save`. `false` shows none. */
  badge?: string | false
  /** After the price. `messages.perMonth` when not set. */
  unit?: string
  /** Below the price of every plan with a number, such as `{total} billed yearly`. `{price}` and `{total}` are filled in. */
  note?: string
}

/** A price: one number for every period, or one per period by its `value`. */
export type PricingPrice = number | Partial<Record<string, number>>

/** A step of a plan that grows with use: up to `upTo` units, this price. */
export interface PricingPlanTier {
  upTo: number
  price: PricingPrice
  /** Replaces the plan's `includes` while this tier is chosen, such as `100K credits / month`. */
  includes?: string
}

/** One line of a plan's list. */
export interface PricingFeature {
  label: string
  /** `false` draws a minus and says it is not there. @default true */
  included?: boolean
  /** A tooltip behind an info icon. */
  info?: string
  /** A small badge after the text, such as `Beta`. */
  badge?: string
  /** Material Symbols name in place of the check. */
  icon?: string
}

/** The button of a plan. */
export interface PricingCta {
  label: string
  /** A link of the app. */
  to?: string | object
  /** A plain link. */
  href?: string
  /** `filled` for the highlighted plan and the look's quiet variant for the others when not set. */
  variant?: ButtonVariant
  /** Leading Material Symbols icon. */
  icon?: string
  /** Trailing Material Symbols icon. */
  trailingIcon?: string
  disabled?: boolean
}

export interface PricingPlan {
  /** Identifies the plan: in `@select`, in the cells of a comparison table, and as a key. */
  id: string
  name: string
  description?: string
  /** Material Symbols name before the name. */
  icon?: string
  /** A word above or beside the name, such as `Most popular`. */
  badge?: string
  /** The recommended plan: a stronger frame, a filled button. With a `meter`, the plan that fits is highlighted instead. */
  highlight?: boolean
  price?: PricingPrice
  /** Replaces the price, such as `Custom` or `Free`. */
  priceText?: string
  /** Writes `messages.from` before the price. */
  from?: boolean
  /** After the price. Replaces the period's unit, such as `/user/month`. */
  unit?: string
  /** Below the price. One text, or one per period. `{price}` and `{total}` are filled in. */
  note?: string | Partial<Record<string, string>>
  /** A line below the price, such as `10,000 credits / month`. */
  includes?: string
  /** Prices by use, for a `meter`. A plan without them does not change with it. */
  tiers?: PricingPlanTier[]
  cta?: PricingCta
  /** Heading of the list, such as `Everything in Pro, plus`. */
  featuresTitle?: string
  features?: (string | PricingFeature)[]
  [key: string]: unknown
}

/** A price as it is shown. */
export interface ResolvedPrice {
  /** The amount, or `undefined` when the plan has none for this period. */
  amount?: number
  /** `amount` for every month the period covers. */
  total?: number
  /** The tier of `tiers` that was used. */
  tier?: PricingPlanTier
  /** The plan has tiers and none of them reaches the use. */
  short?: boolean
}

/* ── Words ──────────────────────────────────────────────────────────────── */

export interface PricingMessages {
  /** Accessible name of the switch of periods. */
  period: string
  /** Badge of a period with a discount. `{percent}` is filled in. */
  save: string
  /** After a price. */
  perMonth: string
  /** Before a price of a plan with `from`. */
  from: string
  /** Read by screen readers for a check. */
  included: string
  /** Read by screen readers for a minus. */
  notIncluded: string
  /** Badge of a highlighted plan without one of its own. Empty for none. */
  recommended: string
  /** Badge of the plan that fits the use. */
  fits: string
  /** The last stop of a usage slider, beyond every tier. */
  custom: string
  /** Accessible name of an info icon. */
  moreInfo: string
  /** Name of the column of features in a comparison table. */
  feature: string
  /** Accessible name of the plan switch of a narrow comparison table. */
  showPlan: string
  /** Heading of a calculator's summary. */
  estimate: string
  /** A calculator's line for a fixed fee. */
  base: string
  /** A calculator's line for a year. */
  perYear: string
  /** A calculator's text for a part that costs nothing. */
  free: string
  /** A meter's use above what a plan includes: `{amount}` and `{included}`. */
  over: string
  /** Graduated tiers, after the use: the rate of the last tier reached, `{rate}`. */
  downTo: string
}

export const PRICING_MESSAGES: PricingMessages = {
  period: 'Billing period',
  save: 'Save {percent}',
  perMonth: '/month',
  from: 'From',
  included: 'Included',
  notIncluded: 'Not included',
  recommended: 'Recommended',
  fits: 'Fits your use',
  custom: 'Custom',
  moreInfo: 'More information',
  feature: 'Feature',
  showPlan: 'Plan to show',
  estimate: 'Estimated cost',
  base: 'Base fee',
  perYear: 'Per year',
  free: 'Free',
  over: '{amount} over {included} included',
  downTo: 'down to {rate}',
}

/** Settings every pricing block shares. */
export interface PricingBaseProps {
  /** ISO 4217 code of the prices. @default 'USD' */
  currency?: string
  /** Language tag for numbers and prices. Inherits from the provider, never from the browser. */
  locale?: string
  /** How the block looks. Inherits from the landing frame around it, else `lined`. */
  look?: LandingLook
  /** Accent family of what is highlighted. The frame's or section's around it, else the look's: `tertiary` in `soft`, `primary` in the others. */
  color?: AccentFamily
  /** The scheme of the dark parts of the `contrast` look. @default 'dark' */
  contrastScheme?: ResolvedScheme
  /** Words, merged over `PRICING_MESSAGES`. */
  messages?: Partial<PricingMessages>
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
}

/* ── Plans ──────────────────────────────────────────────────────────────── */

export type PricingPlansLayout = 'grid' | 'spotlight' | 'list'

/** A slider of use above the plans, which picks each plan's tier and the plan that fits. */
export interface PricingUsage {
  /** Name of the slider, such as `Credits per month`. */
  label: string
  /** The stops, smallest first. */
  steps: number[]
  /** Options of `Intl.NumberFormat` for the stops. Short (`10K`) when not set. */
  format?: Intl.NumberFormatOptions
  /** Adds a last stop beyond every step, for a talk with sales. Its text is `messages.custom`. */
  custom?: boolean
}

/** Named parts that accept extra classes through the `ui` prop. */
export interface PricingPlansSlots {
  root?: string
  /** The row with the switch of periods. */
  toolbar?: string
  switch?: string
  option?: string
  optionBadge?: string
  /** The row with the usage slider. */
  usage?: string
  usageLabel?: string
  usageValue?: string
  grid?: string
  plan?: string
  /** The part with the name, the price and the button. */
  head?: string
  /** The badge, the name and the description. */
  intro?: string
  /** The name and the badge. */
  nameRow?: string
  badge?: string
  name?: string
  description?: string
  /** The price, its note and what it includes. */
  priceBlock?: string
  price?: string
  from?: string
  amount?: string
  currency?: string
  unit?: string
  priceText?: string
  note?: string
  includes?: string
  cta?: string
  /** The part with the list. */
  body?: string
  featuresTitle?: string
  features?: string
  feature?: string
  featureIcon?: string
  featureLabel?: string
  info?: string
  /** The row below the plans. */
  footer?: string
}

export interface PricingPlansProps extends PricingBaseProps {
  plans: PricingPlan[]
  /** The ways to pay. Monthly, and yearly at 20% less, when not set. One period hides the switch. */
  periods?: PricingPeriod[]
  /** `grid` is a row of plans, `spotlight` one plan with its list beside it, `list` a compact row per plan. @default 'grid' */
  layout?: PricingPlansLayout
  /** Columns of the grid on a wide container. The number of plans, at most 4, when not set. */
  columns?: number
  /** A usage slider above the plans, its steps and label. `v-model:usage` is the chosen amount. */
  meter?: PricingUsage
  /** Where the switch of periods is. @default 'center' */
  switchAlign?: 'start' | 'center' | 'end'
  /** Level of the plans' names. @default 3 */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  /** Extra classes per part. */
  ui?: PricingPlansSlots
}

/* ── Comparison table ───────────────────────────────────────────────────── */

/**
 * One cell: `true` a check, `false` or `null` a minus, text or a number as it is. An object adds a
 * note below or a tooltip.
 */
export type PricingCell = boolean | string | number | null | undefined | {
  value?: boolean | string | number | null
  /** A second, quieter line. */
  note?: string
  info?: string
}

export interface PricingTableRow {
  label: string
  /** A tooltip behind an info icon after the label. */
  info?: string
  /** A second line below the label. */
  description?: string
  badge?: string
  /** The cells, by the `id` of each plan, or in the order of `plans`. */
  values: Record<string, PricingCell> | PricingCell[]
}

export interface PricingTableSection {
  title: string
  description?: string
  icon?: string
  rows: PricingTableRow[]
}

export interface PricingTableSlots {
  root?: string
  /** The row of the plan switch of a narrow table. */
  picker?: string
  pickerSwitch?: string
  pickerOption?: string
  table?: string
  /** The `col` of the labels: half the width on a phone, 30% wider. */
  labelColumn?: string
  /** The `col` of each plan. */
  planColumn?: string
  head?: string
  /** The first cell of the header. */
  corner?: string
  cornerInner?: string
  /** The cell of a plan in the header. */
  planCell?: string
  /** What is inside it, with its background. */
  planInner?: string
  planName?: string
  planPrice?: string
  priceFrom?: string
  priceCurrency?: string
  priceAmount?: string
  priceUnit?: string
  priceText?: string
  planCta?: string
  /** The `tbody` of a section. */
  section?: string
  sectionCell?: string
  sectionTitle?: string
  sectionToggle?: string
  sectionDescription?: string
  row?: string
  label?: string
  labelText?: string
  description?: string
  badge?: string
  cell?: string
  check?: string
  minus?: string
  note?: string
  info?: string
}

export interface PricingTableProps extends PricingBaseProps {
  plans: PricingPlan[]
  sections: PricingTableSection[]
  /** The period whose prices the header shows. The first of `periods` when not bound. */
  period?: string
  periods?: PricingPeriod[]
  /** Text of the first header cell, such as `Compare plans`. */
  title?: string
  /** The header with the plans stays at the top while the table scrolls by. Its distance from the top is `--mz-pricing-sticky-top`. @default true */
  sticky?: boolean
  /** Prices and buttons in the header. @default true */
  showPrices?: boolean
  /** Sections fold, with a button on their title. */
  collapsible?: boolean
  /** Extra classes per part. */
  ui?: PricingTableSlots
}

/* ── Calculator ─────────────────────────────────────────────────────────── */

/** A step of a price by volume: up to `upTo` units (`null` for the rest), `rate` for each `per` of them. */
export interface PricingTier {
  upTo: number | null
  rate: number
  /** A fixed amount for reaching this tier. */
  flat?: number
}

/**
 * `graduated`: each tier prices the units inside it, as most usage pricing does. `volume`: every
 * unit costs the rate of the tier the total lands in.
 */
export type PricingTierMode = 'graduated' | 'volume'

export interface PricingOption {
  value: string
  label: string
  description?: string
  /** Shown beside the label, such as `$0.35/hr`. */
  detail?: string
  disabled?: boolean
}

export interface PricingCalculatorField {
  /** Name of the value in the model. */
  key: string
  label: string
  description?: string
  info?: string
  /** `slider` with a number beside it, `number` alone, `choice` buttons in a grid, or `select`. `slider` for a number with a `max`, else `number`; `choice` with options. */
  control?: 'slider' | 'number' | 'choice' | 'select'
  /** For `choice` and `select`. */
  options?: PricingOption[]
  /** Start value. `min`, or the first option, when not set. */
  default?: number | string
  min?: number
  max?: number
  step?: number
  /** Options of `Intl.NumberFormat` for the value. */
  format?: Intl.NumberFormatOptions
  /** Word after the value, such as `requests`. */
  unit?: string
  /** Prices the value as a meter: `rate` for each `per` units over `included`. */
  rate?: number
  /** @default 1 */
  per?: number
  /** Units that cost nothing. */
  included?: number
  /** Volume steps in place of `rate`. */
  tiers?: PricingTier[]
  /** @default 'graduated' */
  tierMode?: PricingTierMode
  /** Text of the rate in the summary, such as `per 1K requests`. */
  rateUnit?: string
}

export type PricingValues = Record<string, number | string>

export interface PricingEstimateLine {
  label: string
  amount: number
  /** A second line, such as `120K × $0.40 per 1K`. */
  detail?: string
}

export interface PricingEstimate {
  total: number
  lines?: PricingEstimateLine[]
  /** Text below the total. */
  detail?: string
}

export type PricingCalculatorLayout = 'sidebar' | 'inline'

export interface PricingCalculatorSlots {
  root?: string
  /** The grid of the fields and the summary. */
  frame?: string
  /** The part with the title and the fields. */
  main?: string
  title?: string
  fields?: string
  field?: string
  fieldHead?: string
  fieldLabel?: string
  fieldValue?: string
  fieldDescription?: string
  /** The grid of a `choice` field. */
  choices?: string
  choice?: string
  choiceLabel?: string
  choiceCheck?: string
  choiceDetail?: string
  summary?: string
  summaryTitle?: string
  total?: string
  currency?: string
  amount?: string
  unit?: string
  detail?: string
  lines?: string
  line?: string
  lineLabel?: string
  lineDetail?: string
  lineAmount?: string
  yearly?: string
  actions?: string
  info?: string
}

export interface PricingCalculatorProps extends PricingBaseProps {
  fields: PricingCalculatorField[]
  /** Works out the cost from the values. Without it, each field with a `rate` or `tiers` is a line, and `base` is added. */
  estimate?: (values: PricingValues) => PricingEstimate
  /** A fixed amount every month. */
  base?: number
  /** `sidebar` puts the summary beside the fields, `inline` the total below them. @default 'sidebar' */
  layout?: PricingCalculatorLayout
  /** Title above the fields. */
  title?: string
  /** After the total. `messages.perMonth` when not set. */
  unit?: string
  /** Adds the total for a year below. */
  yearly?: boolean
  /** Shows a line per meter in the summary. @default true */
  showLines?: boolean
  /** Extra classes per part. */
  ui?: PricingCalculatorSlots
}
